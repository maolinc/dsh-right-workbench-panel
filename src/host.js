return {
  apply(ctx) {
    const fs = ctx.get('fs')
    const subprocess = ctx.get('subprocess')
    const sandboxPolicy = ctx.get('sandboxPolicy')
    const llm = ctx.get('llm')
    const defaultModel = ctx.get('agentDefaultModel')
    const rootDir = sandboxPolicy && sandboxPolicy.workspaceRoot ? sandboxPolicy.workspaceRoot : '.'
    const fail = (error) => ({ ok: false, error: String((error && error.message) || error) })
    const normalized = (value) => String(value).replace(/\\/g, '/').replace(/\/+$/, '')
    const samePath = (a, b) => { const left = normalized(a); const right = normalized(b); return left === right || left.toLowerCase() === right.toLowerCase() }
    const extOf = (name) => { const base = String(name).replace(/^.*[\\/]/, '').toLowerCase(); const dot = base.lastIndexOf('.'); return dot > 0 ? base.slice(dot + 1) : '' }
    const sourceLanguages = {
      js: 'javascript', mjs: 'javascript', cjs: 'javascript', jsx: 'javascript', ts: 'typescript', mts: 'typescript', cts: 'typescript', tsx: 'typescript',
      py: 'python', pyw: 'python', rb: 'ruby', php: 'php', java: 'java', kt: 'kotlin', kts: 'kotlin', go: 'go', rs: 'rust', swift: 'swift',
      c: 'c', h: 'c', cc: 'cpp', cpp: 'cpp', cxx: 'cpp', hpp: 'cpp', cs: 'csharp', fs: 'fsharp', fsx: 'fsharp',
      sh: 'shell', bash: 'shell', zsh: 'shell', fish: 'shell', ps1: 'powershell', bat: 'batch', cmd: 'batch',
      html: 'html', htm: 'html', css: 'css', scss: 'scss', sass: 'sass', less: 'less', xml: 'xml', vue: 'vue', svelte: 'svelte',
      sql: 'sql', graphql: 'graphql', gql: 'graphql', yaml: 'yaml', yml: 'yaml', toml: 'toml', ini: 'ini', conf: 'config', cfg: 'config',
      dart: 'dart', lua: 'lua', r: 'r', scala: 'scala', clj: 'clojure', cljs: 'clojure', ex: 'elixir', exs: 'elixir', erl: 'erlang', hrl: 'erlang',
    }
    const imageMimes = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', bmp: 'image/bmp', svg: 'image/svg+xml', ico: 'image/x-icon', avif: 'image/avif' }
    const audioMimes = { mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', flac: 'audio/flac', aac: 'audio/aac' }
    const videoMimes = { mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', m4v: 'video/mp4', ogv: 'video/ogg' }
    const textExtensions = ['txt', 'log', 'rst', 'tex', 'properties', 'env', 'gitignore', 'gitattributes', 'editorconfig', 'npmrc', 'nvmrc', 'lock']
    const archiveExtensions = ['zip', '7z', 'rar', 'tar', 'gz', 'tgz', 'bz2', 'xz', 'jar', 'war']
    const fontExtensions = ['ttf', 'otf', 'woff', 'woff2', 'eot']
    const specialTextNames = ['dockerfile', 'makefile', 'license', 'readme', 'changelog', 'authors', 'notice']
    const classify = (name) => {
      const lower = String(name).replace(/^.*[\\/]/, '').toLowerCase()
      const extension = extOf(lower)
      if (imageMimes[extension]) return { kind: 'image', extension, language: '', mime: imageMimes[extension] }
      if (audioMimes[extension]) return { kind: 'audio', extension, language: '', mime: audioMimes[extension] }
      if (videoMimes[extension]) return { kind: 'video', extension, language: '', mime: videoMimes[extension] }
      if (extension === 'pdf') return { kind: 'pdf', extension, language: '', mime: 'application/pdf' }
      if (extension === 'md' || extension === 'markdown' || extension === 'mdx') return { kind: 'markdown', extension, language: 'markdown', mime: 'text/markdown' }
      if (extension === 'json' || extension === 'jsonc' || extension === 'json5') return { kind: 'json', extension, language: 'json', mime: 'application/json' }
      if (extension === 'csv' || extension === 'tsv') return { kind: 'table', extension, language: extension, mime: 'text/' + extension }
      if (sourceLanguages[extension]) return { kind: 'code', extension, language: sourceLanguages[extension], mime: 'text/plain' }
      if (archiveExtensions.indexOf(extension) >= 0) return { kind: 'archive', extension, language: '', mime: 'application/octet-stream' }
      if (fontExtensions.indexOf(extension) >= 0) return { kind: 'font', extension, language: '', mime: 'application/octet-stream' }
      if (textExtensions.indexOf(extension) >= 0 || specialTextNames.indexOf(lower) >= 0 || lower.charAt(0) === '.') return { kind: 'text', extension, language: 'text', mime: 'text/plain' }
      return { kind: 'unknown', extension, language: '', mime: 'application/octet-stream' }
    }
    const toBase64 = (bytes) => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
      const chunks = []
      let chunk = ''
      for (let i = 0; i < bytes.length; i += 3) {
        const hasB = i + 1 < bytes.length
        const hasC = i + 2 < bytes.length
        const a = bytes[i]
        const b = hasB ? bytes[i + 1] : 0
        const c = hasC ? bytes[i + 2] : 0
        const n = (a << 16) | (b << 8) | c
        chunk += chars[(n >>> 18) & 63] + chars[(n >>> 12) & 63] + (hasB ? chars[(n >>> 6) & 63] : '=') + (hasC ? chars[n & 63] : '=')
        if (chunk.length >= 32768) { chunks.push(chunk); chunk = '' }
      }
      if (chunk) chunks.push(chunk)
      return chunks.join('')
    }
    harness.handle('list', async (args) => {
      if (fs === undefined) return { ok: false, error: 'fs 服务不可用' }
      try {
        const supplied = args && typeof args.path === 'string' && args.path ? args.path : '/'
        const target = await fs.resolve(supplied === '/' ? rootDir : supplied)
        const info = await fs.stat(target)
        if (!info) return { ok: false, error: '路径不存在：' + supplied }
        if (info.type !== 'directory') return { ok: false, error: '不是目录：' + supplied }
        const rootTarget = await fs.resolve(rootDir)
        const path = fs.processPath(target)
        const rootPath = fs.processPath(rootTarget)
        const displayPath = samePath(path, rootPath) ? '/' : path
        const entries = await fs.listDir(target)
        return {
          ok: true,
          path,
          displayPath,
          entries: entries.map((entry) => {
            const type = entry.type === 'directory' ? 'directory' : 'file'
            const meta = type === 'directory' ? { kind: 'folder', extension: '' } : classify(entry.name)
            return { name: entry.name, type, category: meta.kind, extension: meta.extension, hidden: String(entry.name).charAt(0) === '.', size: typeof entry.size === 'number' ? entry.size : null, path: fs.processPath(entry.target) }
          }),
        }
      } catch (error) { return fail(error) }
    })
    harness.handle('read', async (args) => {
      if (fs === undefined) return { ok: false, error: 'fs 服务不可用' }
      try {
        const requested = String((args && args.path) || '')
        if (!requested) return { ok: false, error: '缺少 path 参数' }
        const target = await fs.resolve(requested)
        const info = await fs.stat(target)
        if (!info) return { ok: false, error: '文件不存在：' + requested }
        if (info.type !== 'file') return { ok: false, error: '不是普通文件：' + requested }
        const path = fs.processPath(target)
        const name = requested.replace(/^.*[\\/]/, '')
        const meta = classify(name)
        const size = typeof info.size === 'number' ? info.size : null
        const base = { ok: true, path, name, size, kind: meta.kind, extension: meta.extension, language: meta.language, mime: meta.mime }
        if (meta.kind === 'image' || meta.kind === 'audio' || meta.kind === 'video' || meta.kind === 'pdf') {
          const maxInline = 5 * 1024 * 1024
          if (size !== null && size > maxInline) return Object.assign(base, { inline: false, reason: '文件超过 5 MB，请使用系统应用打开' })
          try {
            const bytes = await fs.readBytes(target, undefined, maxInline)
            return Object.assign(base, { inline: true, dataUrl: 'data:' + meta.mime + ';base64,' + toBase64(bytes) })
          } catch (error) {
            return Object.assign(base, { inline: false, reason: String((error && error.message) || error) })
          }
        }
        if (meta.kind === 'archive' || meta.kind === 'font') return Object.assign(base, { inline: false, reason: '此格式由系统应用打开' })
        const maxText = 1500000
        if (size !== null && size > maxText) return Object.assign(base, { kind: 'large', originalKind: meta.kind, inline: false, reason: '文本超过 1.5 MB，请使用系统应用打开' })
        try {
          const content = await fs.readText(target)
          return Object.assign(base, { kind: meta.kind === 'unknown' ? 'text' : meta.kind, inline: true, content })
        } catch (error) {
          return Object.assign(base, { kind: 'binary', inline: false, reason: '无法按 UTF-8 文本预览，请使用系统应用打开' })
        }
      } catch (error) { return fail(error) }
    })
    let messageSeq = 0
    harness.handle('chat-send', async (args) => {
      if (llm === undefined) return { ok: false, error: 'llm 服务不可用' }
      if (defaultModel === undefined) return { ok: false, error: '默认模型服务不可用' }
      try {
        const raw = args && Array.isArray(args.messages) ? args.messages.slice(-24) : []
        if (raw.length === 0) return { ok: false, error: '没有可发送的消息' }
        const selection = defaultModel.currentSelection()
        const messages = raw.map((item) => {
          const role = item && item.role === 'assistant' ? 'assistant' : 'user'
          messageSeq += 1
          return { id: 'workbench-side-' + messageSeq, role, content: [{ type: 'text', text: String((item && item.text) || '').slice(0, 20000) }], source: role === 'assistant' ? { kind: 'model', provider: selection.provider, model: selection.model } : { kind: 'user' } }
        })
        const request = { provider: selection.provider, model: selection.model, messages, system: '你是 Codex 风格工作台里的独立侧边聊天助手。请直接、准确、简洁地回答，必要时提供代码。不要声称已经修改文件或运行命令，除非消息中有明确结果。' }
        if (selection.reasoningEffort !== undefined) request.reasoningEffort = selection.reasoningEffort
        let text = ''
        let errorText = null
        for await (const chunk of llm.stream(request)) {
          if (chunk.type === 'text-delta') { text += chunk.text; if (text.length > 120000) { text = text.slice(0, 120000) + '\n\n[输出已截断]'; break } }
          if (chunk.type === 'finish' && chunk.reason && (chunk.reason.kind === 'error' || chunk.reason.kind === 'aborted')) errorText = chunk.reason.failure && chunk.reason.failure.message ? chunk.reason.failure.message : chunk.reason.kind
        }
        if (errorText !== null) return { ok: false, error: errorText, partial: text }
        return { ok: true, text: text || '（模型未返回文本）', provider: selection.provider, model: selection.model }
      } catch (error) { return fail(error) }
    })
    const terms = new Map()
    const spawning = new Map()
    let shellPromise = null
    const CAP = 200000
    const append = (term, text) => { term.buf += text; term.total += text.length; if (term.buf.length > CAP) term.buf = term.buf.slice(-CAP) }
    const clean = (value) => value.replace(/\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g, '').replace(/\x1b\[[0-9;:?]*[ -/]*[@-~]/g, '').replace(/\x1b[@-_]/g, '').replace(/\r/g, '')
    const shell = () => {
      if (shellPromise === null) shellPromise = (async () => {
        for (const name of ['pwsh', 'powershell', 'cmd']) { try { return await subprocess.resolveExecutable(name) } catch (ignore) {} }
        throw new Error('找不到可用的 shell（pwsh / powershell / cmd）')
      })()
      return shellPromise
    }
    const idOf = (args) => String((args && args.id) || 'default').slice(0, 64)
    const ensure = async (id) => {
      if (subprocess === undefined) throw new Error('subprocess 服务不可用，无法启动终端')
      const old = terms.get(id)
      if (old && old.handle && !old.exited) return old
      if (spawning.has(id)) { await spawning.get(id); return terms.get(id) }
      const promise = (async () => {
        const executable = await shell()
        const term = old || { handle: null, buf: '', total: 0, exited: false }
        const handle = await subprocess.spawnTerminal({ argv: [executable], cwd: rootDir, rows: 30, cols: 120, graceMs: 3000 })
        term.handle = handle; term.exited = false; terms.set(id, term)
        if (term.buf) append(term, '\n=== 新终端会话 ===\n')
        handle.output.on('data', (chunk) => append(term, clean(String(chunk))))
        const done = () => { term.exited = true; term.handle = null }
        handle.done.then(done, done)
      })()
      spawning.set(id, promise)
      try { await promise } finally { spawning.delete(id) }
      return terms.get(id)
    }
    harness.handle('term-init', async (args) => { try { const term = await ensure(idOf(args)); return { ok: true, text: term.buf, cursor: term.total, exited: term.exited } } catch (error) { return fail(error) } })
    harness.handle('term-poll', (args) => {
      const term = terms.get(idOf(args))
      if (!term) return { ok: true, text: '', cursor: 0, exited: false, reset: false }
      const base = term.total - term.buf.length
      let cursor = args && typeof args.cursor === 'number' ? args.cursor : base
      const reset = cursor < base
      if (reset) cursor = base
      return { ok: true, text: term.buf.slice(cursor - base), cursor: term.total, exited: term.exited, reset }
    })
    harness.handle('term-write', async (args) => { try { const term = await ensure(idOf(args)); if (!term || !term.handle) return { ok: false, error: '终端已退出' }; await term.handle.write(String((args && args.data) || '')); return { ok: true } } catch (error) { return fail(error) } })
    harness.handle('term-close', async (args) => { try { const id = idOf(args); const term = terms.get(id); terms.delete(id); if (term && term.handle) await term.handle.terminate(); return { ok: true } } catch (error) { return fail(error) } })
    ctx.effect(() => () => { for (const term of terms.values()) if (term.handle) term.handle.terminate(); terms.clear() })
  },
}
