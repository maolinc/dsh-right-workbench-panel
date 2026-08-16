return {
  inject: ['timer'],
  apply(ctx) {
    const slots = ctx.get('slots')
    if (slots === undefined) return
    const layout = ctx.get('layout')
    const workspaces = ctx.get('workspaces')
    const e = React.createElement
    styles.insert([
      '.wb-root{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:13px}',
      '.wb-tabs{position:relative;z-index:30;height:52px;box-sizing:border-box;display:flex;align-items:center;gap:5px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);overflow:visible}.wb-tabstrip{display:flex;align-items:center;gap:5px;min-width:0;flex:1;overflow-x:auto;overflow-y:hidden}',
      '.wb-tab2{display:flex;align-items:center;gap:7px;height:36px;box-sizing:border-box;padding:0 11px;border-radius:10px;cursor:pointer;color:var(--dsw-alias-label-secondary);max-width:210px;border:1px solid transparent;flex:none;font-size:14px}.wb-tab2:hover{background:var(--dsw-alias-bg-layer-1)}.wb-tab2.active{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}.wb-tabtitle{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wb-tabx{padding:0 2px;color:var(--dsw-alias-label-secondary);border-radius:4px;font-size:16px;line-height:18px}.wb-tabx:hover{color:var(--dsw-alias-label-primary)}',
      '.wb-plus,.wb-paneltoggle{border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;width:32px;height:32px;padding:0;border-radius:50%;font-size:18px;display:inline-flex;align-items:center;justify-content:center;flex:none}.wb-plus:hover,.wb-paneltoggle:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}.wb-panelicon,.wb-svgicon{display:block;color:currentColor;flex:none}',
      '.wb-menuwrap,.wb-openwrap{position:relative;z-index:32;flex:none}.wb-menu,.wb-openmenu{position:absolute;top:calc(100% + 6px);right:0;z-index:52;min-width:198px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l2);border-radius:9px;padding:5px;box-shadow:0 8px 24px rgba(0,0,0,.14)}.wb-menu-overlay{position:fixed;inset:0;z-index:42}.wb-menuitem,.wb-openitem{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:6px;cursor:pointer;color:var(--dsw-alias-label-primary);font-size:13px}.wb-menuitem:hover,.wb-openitem:hover{background:var(--dsw-alias-bg-layer-1)}.wb-kbd{margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:11px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:5px;padding:1px 5px}',
      '.wb-body{position:relative;z-index:1;flex:1;min-height:0;display:flex;flex-direction:column}.wb-tabpane{flex:1;min-height:0;display:flex;flex-direction:column}.wb-empty{flex:1;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:0 48px;gap:2px}.wb-empty .wb-menuitem{min-width:250px}.wb-ico{flex:none;width:18px;display:inline-flex;align-items:center;justify-content:center}.wb-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wb-hint{padding:12px;color:var(--dsw-alias-label-secondary);white-space:pre-wrap;line-height:1.6}.wb-error{padding:12px 16px;color:var(--dsw-alias-state-error-primary);white-space:pre-wrap}',
      '.wb-iconbtn{width:36px;height:36px;box-sizing:border-box;border:0;border-radius:50%;padding:0;display:inline-flex;align-items:center;justify-content:center;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);cursor:pointer;flex:none}.wb-iconbtn:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}.wb-iconbtn:disabled{opacity:.38;cursor:default}',
      '.wb-filetab{flex:1;min-height:0;display:flex;flex-direction:column}.wb-filetoolbar{height:48px;box-sizing:border-box;display:flex;align-items:center;gap:8px;padding:0 8px 0 18px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base)}.wb-breadcrumbs{min-width:0;flex:1;display:flex;align-items:center;gap:6px;overflow:hidden;white-space:nowrap}.wb-crumb{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;padding:2px 0;min-width:0;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wb-crumb.root{cursor:pointer}.wb-crumb.root:hover{color:var(--dsw-alias-label-primary)}.wb-crumb.current{color:var(--dsw-alias-label-primary);font-weight:600}.wb-crumbsep{color:var(--dsw-alias-label-secondary);display:inline-flex;align-items:center;flex:none}.wb-fileactions{display:flex;align-items:center;gap:8px;flex:none}.wb-sourcebtn{height:34px;border:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;padding:0 6px;cursor:pointer;white-space:nowrap}.wb-sourcebtn:hover{color:var(--dsw-alias-brand-primary)}.wb-opencontrol{display:flex;align-items:stretch;height:38px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-base);overflow:hidden}.wb-openmain,.wb-opendrop{border:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.wb-openmain{gap:7px;padding:0 11px}.wb-opendrop{width:30px;border-left:1px solid var(--dsw-alias-border-l1)}.wb-openmain:hover:not(:disabled),.wb-opendrop:hover:not(:disabled){background:var(--dsw-alias-bg-layer-1)}.wb-openmain:disabled,.wb-opendrop:disabled{opacity:.4;cursor:default}.wb-editoricon{color:#1688f2}',
      '.wb-filecontent{flex:1;min-height:0;display:flex}.wb-filemain{flex:1;min-width:0;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base)}.wb-filetree{width:clamp(260px,36%,340px);flex:none;border-left:1px solid var(--dsw-alias-border-l1);display:flex;flex-direction:column;min-height:0;background:var(--dsw-alias-bg-base)}.wb-tree-searchbar{height:52px;box-sizing:border-box;padding:9px 10px 7px}.wb-searchbox{height:36px;min-width:0;display:flex;align-items:center;gap:8px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;padding:0 12px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary)}.wb-searchbox:focus-within{border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}.wb-searchinput{width:100%;min-width:0;border:0;outline:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;padding:0;font-size:14px}.wb-searchinput::placeholder{color:var(--dsw-alias-label-secondary)}.wb-searchclear{border:0;background:transparent;color:var(--dsw-alias-label-secondary);padding:0;cursor:pointer;font-size:16px;line-height:1}.wb-treelist{flex:1;min-height:0;overflow:auto;padding:1px 8px 10px}.wb-tree-row{width:100%;height:34px;box-sizing:border-box;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary);display:flex;align-items:center;gap:6px;padding-right:8px;font:inherit;font-size:14px;text-align:left;cursor:pointer}.wb-tree-row:hover{background:var(--dsw-alias-bg-layer-1)}.wb-tree-row.selected{background:var(--dsw-alias-bg-layer-1);font-weight:500}.wb-tree-caret{width:18px;height:22px;display:inline-flex;align-items:center;justify-content:center;color:var(--dsw-alias-label-secondary);flex:none;transition:transform .12s ease}.wb-tree-caret.open{transform:rotate(90deg)}.wb-tree-caret.blank{display:none}.wb-tree-icon{width:18px;display:inline-flex;align-items:center;justify-content:center;flex:none}.wb-tree-name{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wb-tree-childstate{height:32px;display:flex;align-items:center;gap:7px;color:var(--dsw-alias-label-secondary);font-size:12px}.wb-spin{animation:wb-spin .8s linear infinite}@keyframes wb-spin{to{transform:rotate(360deg)}}',
      '.wb-kind-code{color:var(--dsw-alias-brand-primary)}.wb-kind-json,.wb-kind-table{color:var(--dsw-alias-state-warn-primary)}.wb-kind-image,.wb-kind-audio,.wb-kind-video{color:var(--dsw-alias-state-success-primary)}.wb-kind-pdf{color:var(--dsw-alias-state-error-primary)}.wb-kind-markdown,.wb-kind-text,.wb-kind-unknown,.wb-kind-archive,.wb-kind-font{color:var(--dsw-alias-label-secondary)}.wb-folder-ink{color:var(--dsw-alias-label-secondary)}',
      '.wb-placeholder{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;color:var(--dsw-alias-label-secondary)}.wb-ph-ico{display:flex;align-items:center;justify-content:center;color:var(--dsw-alias-label-secondary)}.wb-ph-title{font-size:14px;font-weight:500;color:var(--dsw-alias-label-secondary)}.wb-previewbody{flex:1;min-height:0;overflow:auto;position:relative}',
      '.wb-codeview{min-width:100%;width:max-content;padding:10px 0;font:13px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;tab-size:2}.wb-code-line{display:flex;min-height:20px}.wb-code-line:hover{background:var(--dsw-alias-bg-layer-1)}.wb-line-no{position:sticky;left:0;width:52px;box-sizing:border-box;flex:none;text-align:right;padding-right:13px;color:var(--dsw-alias-label-secondary);user-select:none;background:var(--dsw-alias-bg-base)}.wb-line-code{white-space:pre;padding-right:20px}.wb-token-comment{color:var(--dsw-alias-label-secondary)}.wb-token-string{color:var(--dsw-alias-state-success-primary)}.wb-token-keyword,.wb-token-key{color:var(--dsw-alias-brand-primary)}.wb-token-number{color:var(--dsw-alias-state-warn-primary)}.wb-truncated{padding:8px 14px;color:var(--dsw-alias-state-warn-primary);border-top:1px solid var(--dsw-alias-border-l1)}',
      '.wb-markdown{max-width:900px;margin:0;padding:4px 40px 64px;box-sizing:border-box;font-size:16px;line-height:1.58}.wb-markdown h1,.wb-markdown h2,.wb-markdown h3,.wb-markdown h4,.wb-markdown h5,.wb-markdown h6{letter-spacing:0;color:var(--dsw-alias-label-primary);line-height:1.32}.wb-markdown h1{font-size:30px;margin:0 0 28px;font-weight:650}.wb-markdown h2{font-size:24px;margin:1.5em 0 .65em;border-bottom:1px solid var(--dsw-alias-border-l1);padding-bottom:6px}.wb-markdown h3{font-size:19px;margin:1.35em 0 .55em}.wb-markdown h4,.wb-markdown h5,.wb-markdown h6{font-size:16px;margin:1.2em 0 .45em}.wb-markdown p{margin:1em 0}.wb-markdown ul,.wb-markdown ol{padding-left:26px;margin:1em 0}.wb-markdown li{margin:.35em 0}.wb-markdown blockquote{margin:24px 0;padding:2px 0 2px 16px;border-left:4px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}.wb-markdown code{font:14px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;background:var(--dsw-alias-bg-layer-1);border-radius:4px;padding:1px 4px}.wb-md-codeblock{margin:16px 0;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;overflow:auto;background:var(--dsw-alias-bg-layer-1)}.wb-md-codehead{height:28px;display:flex;align-items:center;padding:0 10px;border-bottom:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:11px}.wb-md-pre{margin:0;padding:12px 14px;font:13px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre}.wb-md-link{color:var(--dsw-alias-brand-primary);text-decoration:none}.wb-md-link:hover{text-decoration:underline}.wb-markdown hr{border:0;border-top:1px solid var(--dsw-alias-border-l1);margin:24px 0}.wb-md-tablewrap{overflow:auto;margin:16px 0}.wb-md-table{border-collapse:collapse;width:100%}.wb-md-table th,.wb-md-table td{border:1px solid var(--dsw-alias-border-l1);padding:7px 9px;text-align:left}.wb-md-table th{background:var(--dsw-alias-bg-layer-1)}',
      '.wb-json{padding:12px 16px 32px;font:13px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace}.wb-json-row{min-height:24px;display:flex;align-items:flex-start;gap:4px;border-radius:4px}.wb-json-row:hover{background:var(--dsw-alias-bg-layer-1)}.wb-json-toggle{width:16px;height:22px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);padding:0;cursor:pointer;flex:none}.wb-json-key{color:var(--dsw-alias-brand-primary)}.wb-json-string{color:var(--dsw-alias-state-success-primary)}.wb-json-number{color:var(--dsw-alias-state-warn-primary)}.wb-json-bool{color:var(--dsw-alias-brand-primary)}.wb-json-null,.wb-json-summary{color:var(--dsw-alias-label-secondary)}.wb-json-error{padding:8px 14px;color:var(--dsw-alias-state-warn-primary);border-bottom:1px solid var(--dsw-alias-border-l1)}',
      '.wb-tableview{min-width:100%;border-collapse:separate;border-spacing:0;font-size:12px}.wb-tableview th,.wb-tableview td{max-width:320px;padding:7px 10px;border-right:1px solid var(--dsw-alias-border-l1);border-bottom:1px solid var(--dsw-alias-border-l1);text-align:left;white-space:pre-wrap;word-break:break-word}.wb-tableview th{position:sticky;top:0;z-index:2;background:var(--dsw-alias-bg-layer-1);font-weight:600}.wb-tableindex{position:sticky;left:0;z-index:1;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);text-align:right!important;width:34px}.wb-imageview,.wb-mediaview,.wb-binaryview{min-height:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--dsw-alias-bg-layer-1)}.wb-imageview{flex-direction:column;gap:10px}.wb-imageview img{display:block;max-width:100%;max-height:calc(100vh - 210px);object-fit:contain}.wb-imagemeta{color:var(--dsw-alias-label-secondary);font-size:11px}.wb-pdfview{width:100%;height:100%;min-height:420px;border:0;background:#fff}.wb-mediaview{flex-direction:column;gap:14px}.wb-mediaview video{max-width:100%;max-height:calc(100vh - 230px)}.wb-mediaview audio{width:min(520px,100%)}.wb-binaryview{flex-direction:column;gap:8px;text-align:center}.wb-binarytitle{font-size:15px;font-weight:600}.wb-binarymeta{color:var(--dsw-alias-label-secondary)}.wb-primarybtn{margin-top:8px;height:34px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:0 13px;cursor:pointer}.wb-primarybtn:hover{background:var(--dsw-alias-bg-layer-2)}',
      '.wb-bar{display:flex;align-items:center;gap:6px;padding:6px 8px;border-bottom:1px solid var(--dsw-alias-border-l1)}.wb-btn{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);border-radius:6px;padding:3px 8px;cursor:pointer;font-size:12px}.wb-btn:disabled{opacity:.4;cursor:default}.wb-btn:hover:not(:disabled){color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2)}.wb-path2{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.wb-chat,.wb-browser,.wb-term{flex:1;min-height:0;display:flex;flex-direction:column}.wb-chatview{flex:1;min-height:0;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}.wb-msg{display:flex;flex-direction:column;gap:4px;max-width:88%}.wb-msg.user{align-self:flex-end}.wb-msg.assistant{align-self:flex-start}.wb-msgrole{font-size:10px;color:var(--dsw-alias-label-secondary);padding:0 4px}.wb-msgbody{white-space:pre-wrap;word-break:break-word;line-height:1.55;padding:8px 10px;border-radius:8px;background:var(--dsw-alias-bg-layer-1)}.wb-msg.user .wb-msgbody{background:var(--dsw-alias-bg-layer-2)}.wb-chattyping{align-self:flex-start;padding:8px 10px;background:var(--dsw-alias-bg-layer-1);border-radius:8px;color:var(--dsw-alias-label-secondary)}.wb-chatinputbar{display:flex;align-items:flex-end;gap:7px;padding:8px;border-top:1px solid var(--dsw-alias-border-l1)}.wb-chatinput{flex:1;min-width:0;min-height:36px;max-height:120px;resize:vertical;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:8px;font-family:inherit;font-size:12px;line-height:1.4;outline:none}.wb-send{border:0;border-radius:50%;width:34px;height:34px;background:var(--dsw-alias-label-primary);color:var(--dsw-alias-bg-base);cursor:pointer;font-size:15px}.wb-send:disabled{opacity:.35;cursor:default}',
      '.wb-termview{flex:1;min-height:0;overflow:auto;margin:0;padding:8px 10px;background:var(--dsw-alias-bg-layer-1);font:12px/1.45 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;word-break:break-all}.wb-termbar{display:flex;align-items:center;gap:6px;padding:6px 8px;border-top:1px solid var(--dsw-alias-border-l1)}.wb-prompt{color:var(--dsw-alias-brand-primary);font-weight:700}.wb-terminput,.wb-url{flex:1;min-width:0;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:5px 8px;outline:none}.wb-frame{flex:1;min-height:0;border:0;background:#fff}.wb-openbtn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;box-sizing:border-box;border:0;background:transparent;color:var(--dsw-alias-label-secondary);border-radius:50%;padding:0;cursor:pointer}.wb-openbtn:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}',
      '@media(max-width:700px){.wb-tabs{height:48px;padding:6px 8px}.wb-tab2{height:34px}.wb-filetree{width:248px}.wb-filetoolbar{padding-left:10px}.wb-sourcebtn{font-size:0}.wb-sourcebtn:after{content:\"源码\";font-size:12px}.wb-openmain{padding:0 8px}.wb-openmain span{display:none}.wb-markdown{padding-left:24px;padding-right:24px}.wb-markdown h1{font-size:26px}}',
    ].join('\
'))

    let panelOpen = false
    const setPanel = (open) => { if (layout) { panelOpen = open; if (open) layout.openDetails(); else layout.closeDetails() } }
    const togglePanel = () => setPanel(!panelOpen)
    const svg = (size, children, className) => e('svg', { className: 'wb-svgicon' + (className ? ' ' + className : ''), width: size, height: size, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true' }, children)
    const panelIcon = () => e('svg', { className: 'wb-panelicon', width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true' }, e('rect', { x: 1, y: 1, width: 14, height: 14, rx: 3.5, stroke: 'currentColor', strokeWidth: 1.35 }), e('path', { d: 'M5.5 1.5V14.5', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round' }))
    const folderClosedIcon = (size) => svg(size || 16, [e('path', { key: 'f', d: 'M1.5 4.3V3.7C1.5 2.76 2.26 2 3.2 2H5.7L7.25 3.6H12.8C13.74 3.6 14.5 4.36 14.5 5.3V12.3C14.5 13.24 13.74 14 12.8 14H3.2C2.26 14 1.5 13.24 1.5 12.3V4.3Z', fill: 'currentColor', opacity: .14 }), e('path', { key: 'o', d: 'M1.5 4.3V3.7C1.5 2.76 2.26 2 3.2 2H5.7L7.25 3.6H12.8C13.74 3.6 14.5 4.36 14.5 5.3V12.3C14.5 13.24 13.74 14 12.8 14H3.2C2.26 14 1.5 13.24 1.5 12.3V4.3Z', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round' })], 'wb-folder-ink')
    const folderOpenIcon = (size) => svg(size || 16, [e('path', { key: 'b', d: 'M2 6.6V3.8C2 2.8 2.8 2 3.8 2H5.7L7.2 3.6H12.2C13.2 3.6 14 4.4 14 5.4V6.6', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round' }), e('path', { key: 'f', d: 'M3.2 6.5H13.7C14.25 6.5 14.65 7.02 14.5 7.55L13.05 12.75C12.84 13.49 12.17 14 11.4 14H3.05C1.95 14 1.14 12.96 1.43 11.9L2.2 7.14C2.32 6.76 2.72 6.5 3.2 6.5Z', fill: 'currentColor', opacity: .16 }), e('path', { key: 'o', d: 'M3.2 6.5H13.7C14.25 6.5 14.65 7.02 14.5 7.55L13.05 12.75C12.84 13.49 12.17 14 11.4 14H3.05C1.95 14 1.14 12.96 1.43 11.9L2.2 7.14C2.32 6.76 2.72 6.5 3.2 6.5Z', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round' })], 'wb-folder-ink')
    const documentIcon = (size, kind) => svg(size || 16, [e('path', { key: 'p', d: 'M3 1.5H8.8L13 5.7V14.5H3V1.5Z', stroke: 'currentColor', strokeWidth: 1.15, strokeLinejoin: 'round' }), e('path', { key: 'f', d: 'M8.75 1.75V5.75H12.75', stroke: 'currentColor', strokeWidth: 1.15, strokeLinejoin: 'round' })], 'wb-kind-' + (kind || 'text'))
    const codeIcon = (size) => svg(size || 16, [e('path', { key: 'l', d: 'M5.5 4.25L2 8L5.5 11.75', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round', strokeLinejoin: 'round' }), e('path', { key: 'r', d: 'M10.5 4.25L14 8L10.5 11.75', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round', strokeLinejoin: 'round' }), e('path', { key: 's', d: 'M9.2 2.75L6.8 13.25', stroke: 'currentColor', strokeWidth: 1.15, strokeLinecap: 'round' })], 'wb-kind-code')
    const imageIcon = (size) => svg(size || 16, [e('rect', { key: 'r', x: 1.5, y: 2, width: 13, height: 12, rx: 2, stroke: 'currentColor', strokeWidth: 1.2 }), e('circle', { key: 'c', cx: 5.2, cy: 5.7, r: 1.2, fill: 'currentColor' }), e('path', { key: 'm', d: 'M2.5 12L6.3 8.4L8.7 10.6L11 8.6L14 11.5', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' })], 'wb-kind-image')
    const gridIcon = (size) => svg(size || 16, [e('rect', { key: 'r', x: 1.5, y: 2, width: 13, height: 12, rx: 1.5, stroke: 'currentColor', strokeWidth: 1.15 }), e('path', { key: 'p', d: 'M1.8 6H14.2M1.8 10H14.2M6 2.3V13.7M10 2.3V13.7', stroke: 'currentColor', strokeWidth: 1 })], 'wb-kind-table')
    const mediaIcon = (size, kind) => kind === 'video' ? svg(size || 16, [e('rect', { key: 'r', x: 1.5, y: 2.5, width: 13, height: 11, rx: 2, stroke: 'currentColor', strokeWidth: 1.2 }), e('path', { key: 'p', d: 'M6.5 5.5L10.8 8L6.5 10.5V5.5Z', fill: 'currentColor' })], 'wb-kind-video') : svg(size || 16, [e('path', { key: 'p', d: 'M6.5 12.2V4L13 2.5V10.5', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }), e('ellipse', { key: 'a', cx: 4.5, cy: 12.2, rx: 2, ry: 1.5, fill: 'currentColor' }), e('ellipse', { key: 'b', cx: 11, cy: 10.5, rx: 2, ry: 1.5, fill: 'currentColor' })], 'wb-kind-audio')
    const bracesIcon = (size) => svg(size || 16, e('path', { d: 'M6.2 2.2H5.4C4.4 2.2 4 2.75 4 3.7V6.05C4 7.15 3.45 7.75 2.5 8C3.45 8.25 4 8.85 4 9.95V12.3C4 13.25 4.4 13.8 5.4 13.8H6.2M9.8 2.2H10.6C11.6 2.2 12 2.75 12 3.7V6.05C12 7.15 12.55 7.75 13.5 8C12.55 8.25 12 8.85 12 9.95V12.3C12 13.25 11.6 13.8 10.6 13.8H9.8', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }), 'wb-kind-json')
    const markdownIcon = (size) => svg(size || 16, [e('rect', { key: 'r', x: 1.5, y: 2.5, width: 13, height: 11, rx: 2, stroke: 'currentColor', strokeWidth: 1.15 }), e('path', { key: 'm', d: 'M3.5 10V6L5.5 8L7.5 6V10M9.2 8.5L11 10.2L12.8 8.5M11 5.8V10', stroke: 'currentColor', strokeWidth: 1.05, strokeLinecap: 'round', strokeLinejoin: 'round' })], 'wb-kind-markdown')
    const chevronIcon = (size) => svg(size || 12, e('path', { d: 'M5.5 3L10.5 8L5.5 13', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    const downIcon = (size) => svg(size || 12, e('path', { d: 'M3 5.5L8 10.5L13 5.5', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    const searchIcon = () => svg(15, [e('circle', { key: 'c', cx: 6.5, cy: 6.5, r: 4.5, stroke: 'currentColor', strokeWidth: 1.25 }), e('path', { key: 'p', d: 'M10 10L14 14', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round' })])
    const externalIcon = () => svg(15, [e('path', { key: 'b', d: 'M7 3H3.5C2.67 3 2 3.67 2 4.5V12.5C2 13.33 2.67 14 3.5 14H11.5C12.33 14 13 13.33 13 12.5V9', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }), e('path', { key: 'a', d: 'M9 2H14V7M14 2L7.5 8.5', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' })])
    const editorIcon = () => svg(17, [e('path', { key: 'a', d: 'M10.4 1.8L5.8 6L2.8 3.7L1.2 4.8L4.1 8L1.2 11.2L2.8 12.3L5.8 10L10.4 14.2L14.8 12.5V3.5L10.4 1.8Z', fill: 'currentColor', opacity: .22 }), e('path', { key: 'b', d: 'M10.4 1.8L5.8 6L2.8 3.7L1.2 4.8L4.1 8L1.2 11.2L2.8 12.3L5.8 10L10.4 14.2L14.8 12.5V3.5L10.4 1.8ZM10.4 5V11L6.3 8L10.4 5Z', fill: 'currentColor' })], 'wb-editoricon')
    const categoryOf = (name) => {
      const lower = String(name).toLowerCase(); const dot = lower.lastIndexOf('.'); const ext = dot > 0 ? lower.slice(dot + 1) : ''
      if (['png','jpg','jpeg','gif','webp','bmp','svg','ico','avif'].indexOf(ext) >= 0) return 'image'
      if (['md','markdown','mdx'].indexOf(ext) >= 0) return 'markdown'
      if (['json','jsonc','json5'].indexOf(ext) >= 0) return 'json'
      if (['csv','tsv'].indexOf(ext) >= 0) return 'table'
      if (['mp3','wav','ogg','m4a','flac','aac'].indexOf(ext) >= 0) return 'audio'
      if (['mp4','webm','mov','m4v','ogv'].indexOf(ext) >= 0) return 'video'
      if (ext === 'pdf') return 'pdf'
      if (['zip','7z','rar','tar','gz','tgz','bz2','xz'].indexOf(ext) >= 0) return 'archive'
      if (['js','mjs','cjs','jsx','ts','tsx','py','rb','php','java','kt','go','rs','swift','c','h','cpp','hpp','cs','sh','ps1','html','css','scss','xml','vue','svelte','sql','graphql','yaml','yml','toml','ini','lua','dart'].indexOf(ext) >= 0) return 'code'
      return 'text'
    }
    const fileTypeIcon = (name, category, size) => {
      const kind = category || categoryOf(name)
      if (kind === 'code') return codeIcon(size || 16)
      if (kind === 'json') return bracesIcon(size || 16)
      if (kind === 'markdown') return markdownIcon(size || 16)
      if (kind === 'table') return gridIcon(size || 16)
      if (kind === 'image') return imageIcon(size || 16)
      if (kind === 'audio' || kind === 'video') return mediaIcon(size || 16, kind)
      return documentIcon(size || 16, kind)
    }
    const sorted = (items) => items.slice().sort((a, b) => ((a.type === 'directory' ? 0 : 1) - (b.type === 'directory' ? 0 : 1)) || String(a.name).localeCompare(String(b.name), undefined, { numeric: true, sensitivity: 'base' }))
    const normalizePath = (value) => String(value || '').replace(/\\\\/g, '/').replace(/\\/+$/, '')
    const samePath = (a, b) => { const x = normalizePath(a); const y = normalizePath(b); return x === y || x.toLowerCase() === y.toLowerCase() }
    const baseName = (value) => { const parts = normalizePath(value).split('/').filter(Boolean); return parts.length ? parts[parts.length - 1] : '/' }
    const relativePath = (path, root) => { const p = normalizePath(path); const r = normalizePath(root); if (samePath(p, r)) return ''; if (p.toLowerCase().indexOf(r.toLowerCase() + '/') === 0) return p.slice(r.length + 1); return p }
    const formatBytes = (size) => { if (typeof size !== 'number') return ''; if (size < 1024) return size + ' B'; if (size < 1048576) return (size / 1024).toFixed(size < 10240 ? 1 : 0) + ' KB'; return (size / 1048576).toFixed(size < 10485760 ? 1 : 0) + ' MB' }
    const chatIcon = (size) => svg(size || 16, [e('path', { key: 'b', d: 'M2 3.5C2 2.67 2.67 2 3.5 2H12.5C13.33 2 14 2.67 14 3.5V9.5C14 10.33 13.33 11 12.5 11H7L3.5 14V11H3.5C2.67 11 2 10.33 2 9.5V3.5Z', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round' })])
    const globeIcon = (size) => svg(size || 16, [e('circle', { key: 'c', cx: 8, cy: 8, r: 6, stroke: 'currentColor', strokeWidth: 1.2 }), e('ellipse', { key: 'e', cx: 8, cy: 8, rx: 3, ry: 6, stroke: 'currentColor', strokeWidth: 1.2 }), e('path', { key: 'p', d: 'M2 8H14', stroke: 'currentColor', strokeWidth: 1.2 })])
    const terminalIcon = (size) => svg(size || 16, [e('rect', { key: 'r', x: 1.5, y: 2.5, width: 13, height: 11, rx: 2, stroke: 'currentColor', strokeWidth: 1.2 }), e('path', { key: 'p', d: 'M4 6L6.5 8.5L4 11', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }), e('path', { key: 'l', d: 'M8 11H12', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' })])
    const plusIcon = (size) => svg(size || 16, [e('path', { key: 'p', d: 'M8 3.5V12.5M3.5 8H12.5', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' })])
    const closeIcon = (size) => svg(size || 14, [e('path', { key: 'p', d: 'M4 4L12 12M12 4L4 12', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' })])
    const typeIcon = (type) => type === 'file' ? folderClosedIcon(17) : type === 'chat' ? chatIcon(17) : type === 'browser' ? globeIcon(17) : terminalIcon(17)
    const titleFor = (type) => type === 'file' ? '文件' : type === 'chat' ? '侧边聊天' : type === 'browser' ? '浏览器' : '终端'

    function TreeNode(props) {
      const [open, setOpen] = React.useState(false)
      const [state, setState] = React.useState('idle')
      const [children, setChildren] = React.useState([])
      const [error, setError] = React.useState(null)
      const isDir = props.entry.type === 'directory'
      const selected = !isDir && samePath(props.entry.path, props.selectedPath)
      const toggle = () => {
        if (!isDir) { props.openFile(props.entry); return }
        if (open) { setOpen(false); return }
        setOpen(true)
        if (state === 'idle' || state === 'error') {
          setState('loading'); setError(null)
          host.call('list', { path: props.entry.path }).then((r) => { if (r && r.ok) { setChildren(r.entries); setState('ready') } else { setError((r && r.error) || '目录加载失败'); setState('error') } }).catch((x) => { setError(String(x)); setState('error') })
        }
      }
      const caretClass = 'wb-tree-caret' + (open ? ' open' : '')
      const rowClass = 'wb-tree-row' + (selected ? ' selected' : '')
      const caretContent = isDir ? chevronIcon(12) : fileTypeIcon(props.entry.name, props.entry.category, 16)
      const row = e('button', { type: 'button', className: rowClass, style: { paddingLeft: (8 + props.depth * 22) + 'px' }, onClick: toggle, title: props.entry.path, role: 'treeitem', 'aria-expanded': isDir ? open : undefined, 'aria-current': selected ? 'true' : undefined }, e('span', { className: caretClass }, caretContent), e('span', { className: 'wb-tree-name' }, props.entry.name))
      let childView = null
      if (open && state === 'loading') childView = e('div', { className: 'wb-tree-childstate', style: { paddingLeft: (32 + props.depth * 22) + 'px' } }, '加载中…')
      else if (open && state === 'error') childView = e('div', { className: 'wb-tree-childstate', style: { paddingLeft: (32 + props.depth * 22) + 'px', color: 'var(--dsw-alias-state-error-primary)' } }, error)
      else if (open && state === 'ready') {
        const q = props.filter.toLowerCase()
        const visible = sorted(q ? children.filter((x) => x.type === 'directory' || String(x.name).toLowerCase().indexOf(q) >= 0) : children)
        if (visible.length === 0) childView = e('div', { className: 'wb-tree-childstate', style: { paddingLeft: (32 + props.depth * 22) + 'px' } }, q ? '无匹配项' : '空文件夹')
        else childView = visible.map((child) => e(TreeNode, { key: props.revision + ':' + child.path, entry: child, depth: props.depth + 1, filter: props.filter, selectedPath: props.selectedPath, openFile: props.openFile, revision: props.revision }))
      }
      return e('div', null, row, childView)
    }

    const keywordList = 'as async await break case catch class const continue debugger default delete do else export extends false finally for from function get if implements import in instanceof interface let new null of package private protected public return set static super switch this throw true try typeof undefined var void while with yield def lambda nonlocal global elif except pass raise self and or not is match struct enum trait impl fn mut pub use mod crate where loop move ref type select defer go map chan range fallthrough func package namespace using readonly override abstract sealed virtual'.split(' ')
    function tokenizeLine(line, language, lineKey) {
      if (!line) return [' ']
      const out = []
      const pattern = /(\\/\\/.*$|\\/\\*.*?\\*\\/|\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`|\\b\\d+(?:\\.\\d+)?\\b|\\b[A-Za-z_$][\\w$]*\\b)/g
      let cursor = 0; let match; let index = 0
      while ((match = pattern.exec(line)) !== null) {
        if (match.index > cursor) out.push(line.slice(cursor, match.index))
        const token = match[0]
        let className = ''
        if (token.indexOf('//') === 0 || token.indexOf('/*') === 0) className = 'wb-token-comment'
        else if (token.charAt(0) === '\"' || token.charAt(0) === \"'\" || token.charAt(0) === '`') className = language === 'json' && line.slice(pattern.lastIndex).trim().charAt(0) === ':' ? 'wb-token-key' : 'wb-token-string'
        else if (/^\\d/.test(token)) className = 'wb-token-number'
        else if (keywordList.indexOf(token) >= 0) className = 'wb-token-keyword'
        out.push(className ? e('span', { key: lineKey + ':' + index, className }, token) : token)
        cursor = pattern.lastIndex; index += 1
      }
      if (cursor < line.length) out.push(line.slice(cursor))
      return out
    }
    function CodeView(props) {
      const content = String(props.content || '')
      const lines = content.split('\
')
      const limit = Math.min(lines.length, 5000)
      const rich = content.length < 300000
      const nodes = []
      for (let i = 0; i < limit; i += 1) nodes.push(e('div', { key: i, className: 'wb-code-line' }, e('span', { className: 'wb-line-no' }, i + 1), e('span', { className: 'wb-line-code' }, rich ? tokenizeLine(lines[i], props.language || 'text', i) : (lines[i] || ' '))))
      return e('div', null, e('div', { className: 'wb-codeview' }, nodes), lines.length > limit ? e('div', { className: 'wb-truncated' }, '仅渲染前 ' + limit + ' 行，共 ' + lines.length + ' 行') : null)
    }
    function inlineMarkdown(text, keyBase) {
      const nodes = []
      const pattern = /(`[^`]+`|\\*\\*[^*]+\\*\\*|\\[[^\\]]+\\]\\([^)]+\\))/g
      let cursor = 0; let match; let index = 0
      while ((match = pattern.exec(text)) !== null) {
        if (match.index > cursor) nodes.push(text.slice(cursor, match.index))
        const token = match[0]
        if (token.charAt(0) === '`') nodes.push(e('code', { key: keyBase + ':' + index }, token.slice(1, -1)))
        else if (token.indexOf('**') === 0) nodes.push(e('strong', { key: keyBase + ':' + index }, token.slice(2, -2)))
        else {
          const split = token.lastIndexOf('](')
          const label = token.slice(1, split)
          const href = token.slice(split + 2, -1)
          const safe = /^(https?:|mailto:)/i.test(href)
          nodes.push(safe ? e('a', { key: keyBase + ':' + index, className: 'wb-md-link', href, target: '_blank', rel: 'noreferrer' }, label) : e('span', { key: keyBase + ':' + index, className: 'wb-md-link', title: href }, label))
        }
        cursor = pattern.lastIndex; index += 1
      }
      if (cursor < text.length) nodes.push(text.slice(cursor))
      return nodes
    }
    const tableCells = (line) => line.trim().replace(/^\\|/, '').replace(/\\|$/, '').split('|').map((x) => x.trim())
    const markdownSpecial = (line) => /^\\s*(```|#{1,6}\\s|[-*+]\\s|\\d+\\.\\s|>\\s|---+\\s*$)/.test(line)
    function MarkdownView(props) {
      const lines = String(props.content || '').split('\
')
      const nodes = []
      let i = 0
      while (i < lines.length) {
        const line = lines[i]
        if (!line.trim()) { i += 1; continue }
        if (/^\\s*```/.test(line)) {
          const language = line.trim().slice(3).trim() || 'text'; const body = []; i += 1
          while (i < lines.length && !/^\\s*```/.test(lines[i])) { body.push(lines[i]); i += 1 }
          if (i < lines.length) i += 1
          nodes.push(e('div', { key: 'code-' + i, className: 'wb-md-codeblock' }, e('div', { className: 'wb-md-codehead' }, language), e('pre', { className: 'wb-md-pre' }, body.join('\
')))); continue
        }
        const heading = line.match(/^\\s*(#{1,6})\\s+(.+)$/)
        if (heading) { const level = heading[1].length; nodes.push(e('h' + level, { key: 'h-' + i }, inlineMarkdown(heading[2], 'h' + i))); i += 1; continue }
        if (line.indexOf('|') >= 0 && i + 1 < lines.length && /^\\s*\\|?\\s*:?-{3,}/.test(lines[i + 1])) {
          const headers = tableCells(line); i += 2; const rows = []
          while (i < lines.length && lines[i].indexOf('|') >= 0 && lines[i].trim()) { rows.push(tableCells(lines[i])); i += 1 }
          const head = e('thead', null, e('tr', null, headers.map((cell, x) => e('th', { key: x }, inlineMarkdown(cell, 'th' + x)))))
          const body = e('tbody', null, rows.map((row, y) => e('tr', { key: y }, row.map((cell, x) => e('td', { key: x }, inlineMarkdown(cell, 'td' + y + ':' + x))))))
          nodes.push(e('div', { key: 'table-' + i, className: 'wb-md-tablewrap' }, e('table', { className: 'wb-md-table' }, head, body))); continue
        }
        if (/^\\s*[-*+]\\s+/.test(line)) {
          const items = []
          while (i < lines.length && /^\\s*[-*+]\\s+/.test(lines[i])) { items.push(lines[i].replace(/^\\s*[-*+]\\s+/, '')); i += 1 }
          nodes.push(e('ul', { key: 'ul-' + i }, items.map((item, x) => e('li', { key: x }, inlineMarkdown(item, 'ul' + i + ':' + x))))); continue
        }
        if (/^\\s*\\d+\\.\\s+/.test(line)) {
          const items = []
          while (i < lines.length && /^\\s*\\d+\\.\\s+/.test(lines[i])) { items.push(lines[i].replace(/^\\s*\\d+\\.\\s+/, '')); i += 1 }
          nodes.push(e('ol', { key: 'ol-' + i }, items.map((item, x) => e('li', { key: x }, inlineMarkdown(item, 'ol' + i + ':' + x))))); continue
        }
        if (/^\\s*>\\s?/.test(line)) {
          const quote = []
          while (i < lines.length && /^\\s*>\\s?/.test(lines[i])) { quote.push(lines[i].replace(/^\\s*>\\s?/, '')); i += 1 }
          nodes.push(e('blockquote', { key: 'q-' + i }, inlineMarkdown(quote.join(' '), 'q' + i))); continue
        }
        if (/^\\s*---+\\s*$/.test(line)) { nodes.push(e('hr', { key: 'hr-' + i })); i += 1; continue }
        const paragraph = [line.trim()]; i += 1
        while (i < lines.length && lines[i].trim() && !markdownSpecial(lines[i]) && !(lines[i].indexOf('|') >= 0 && i + 1 < lines.length && /^\\s*\\|?\\s*:?-{3,}/.test(lines[i + 1]))) { paragraph.push(lines[i].trim()); i += 1 }
        nodes.push(e('p', { key: 'p-' + i }, inlineMarkdown(paragraph.join(' '), 'p' + i)))
      }
      return e('article', { className: 'wb-markdown' }, nodes)
    }
    function JsonNode(props) {
      const value = props.value
      const expandable = value !== null && typeof value === 'object'
      const [open, setOpen] = React.useState(props.depth < 2)
      const prefix = props.name === null ? null : e('span', { className: 'wb-json-key' }, JSON.stringify(String(props.name)) + ':')
      if (!expandable) {
        let scalar
        if (value === null) scalar = e('span', { className: 'wb-json-null' }, 'null')
        else if (typeof value === 'string') scalar = e('span', { className: 'wb-json-string' }, JSON.stringify(value))
        else if (typeof value === 'number') scalar = e('span', { className: 'wb-json-number' }, String(value))
        else scalar = e('span', { className: 'wb-json-bool' }, String(value))
        return e('div', { className: 'wb-json-row', style: { paddingLeft: (props.depth * 16) + 'px' } }, e('span', { className: 'wb-json-toggle' }), prefix, scalar)
      }
      const keys = Object.keys(value)
      const opener = Array.isArray(value) ? '[' : '{'
      const closer = Array.isArray(value) ? ']' : '}'
      const row = e('div', { className: 'wb-json-row', style: { paddingLeft: (props.depth * 16) + 'px' } }, e('button', { type: 'button', className: 'wb-json-toggle', onClick: () => setOpen(!open) }, open ? '⌄' : '›'), prefix, e('span', null, opener), !open ? e('span', { className: 'wb-json-summary' }, keys.length + ' 项 ' + closer) : null)
      let children = null
      if (open) {
        const shown = keys.slice(0, 500).map((key) => e(JsonNode, { key, name: key, value: value[key], depth: props.depth + 1 }))
        if (keys.length > 500) shown.push(e('div', { key: 'more', className: 'wb-json-summary', style: { paddingLeft: ((props.depth + 1) * 16 + 16) + 'px' } }, '另有 ' + (keys.length - 500) + ' 项未展开'))
        shown.push(e('div', { key: 'close', className: 'wb-json-row', style: { paddingLeft: (props.depth * 16 + 16) + 'px' } }, closer))
        children = shown
      }
      return e('div', null, row, children)
    }
    function JsonView(props) {
      try { return e('div', { className: 'wb-json' }, e(JsonNode, { name: null, value: JSON.parse(props.content), depth: 0 })) }
      catch (error) { return e('div', null, e('div', { className: 'wb-json-error' }, 'JSON 无法解析，已显示源码'), e(CodeView, { content: props.content, language: 'json' })) }
    }
    function parseDelimited(text, delimiter) {
      const rows = []; let row = []; let cell = ''; let quoted = false
      for (let i = 0; i < text.length; i += 1) {
        const ch = text.charAt(i)
        if (quoted) {
          if (ch === '\"' && text.charAt(i + 1) === '\"') { cell += '\"'; i += 1 }
          else if (ch === '\"') quoted = false
          else cell += ch
        } else if (ch === '\"') quoted = true
        else if (ch === delimiter) { row.push(cell); cell = '' }
        else if (ch === '\
') { row.push(cell.replace(/\\r$/, '')); rows.push(row); row = []; cell = ''; if (rows.length >= 500) break }
        else cell += ch
      }
      if (cell || row.length) { row.push(cell.replace(/\\r$/, '')); rows.push(row) }
      return rows
    }
    function TableView(props) {
      const rows = parseDelimited(String(props.content || ''), props.extension === 'tsv' ? '\\t' : ',')
      if (rows.length === 0) return e('div', { className: 'wb-hint' }, '空表格')
      const width = Math.min(60, rows.reduce((max, row) => Math.max(max, row.length), 0))
      const header = rows[0]
      const headCells = [e('th', { key: 'index', className: 'wb-tableindex' }, '#')]
      for (let i = 0; i < width; i += 1) headCells.push(e('th', { key: i }, header[i] || ''))
      const bodyRows = rows.slice(1).map((row, y) => { const cells = [e('td', { key: 'index', className: 'wb-tableindex' }, y + 1)]; for (let x = 0; x < width; x += 1) cells.push(e('td', { key: x }, row[x] || '')); return e('tr', { key: y }, cells) })
      return e('table', { className: 'wb-tableview' }, e('thead', null, e('tr', null, headCells)), e('tbody', null, bodyRows))
    }
    function BinaryView(props) {
      const labels = { pdf: 'PDF 文档', audio: '音频文件', video: '视频文件', archive: '压缩文件', font: '字体文件', binary: '二进制文件', large: '大型文件', unknown: '文件' }
      return e('div', { className: 'wb-binaryview' }, e('div', { className: 'wb-ph-ico' }, fileTypeIcon(props.file.name, props.file.kind, 42)), e('div', { className: 'wb-binarytitle' }, labels[props.file.kind] || '文件'), e('div', { className: 'wb-binarymeta' }, [formatBytes(props.file.size), props.file.reason].filter(Boolean).join(' · ')), e('button', { type: 'button', className: 'wb-primarybtn', onClick: props.openExternal, disabled: workspaces === undefined }, '使用系统应用打开'))
    }
    function FilePreview(props) {
      const file = props.file
      let body
      if (file.kind === 'markdown') body = props.mode === 'source' ? e(CodeView, { content: file.content, language: 'markdown' }) : e(MarkdownView, { content: file.content })
      else if (file.kind === 'json') body = props.mode === 'source' ? e(CodeView, { content: file.content, language: 'json' }) : e(JsonView, { content: file.content })
      else if (file.kind === 'table') body = props.mode === 'source' ? e(CodeView, { content: file.content, language: file.extension }) : e(TableView, { content: file.content, extension: file.extension })
      else if ((file.kind === 'code' || file.kind === 'text') && typeof file.content === 'string') body = e(CodeView, { content: file.content, language: file.language || 'text' })
      else if (file.kind === 'image' && file.dataUrl) body = e('div', { className: 'wb-imageview' }, e('img', { src: file.dataUrl, alt: file.name }), e('div', { className: 'wb-imagemeta' }, formatBytes(file.size)))
      else if (file.kind === 'pdf' && file.dataUrl) body = e('iframe', { className: 'wb-pdfview', src: file.dataUrl, title: file.name })
      else if (file.kind === 'audio' && file.dataUrl) body = e('div', { className: 'wb-mediaview' }, mediaIcon(42, 'audio'), e('audio', { controls: true, src: file.dataUrl }))
      else if (file.kind === 'video' && file.dataUrl) body = e('div', { className: 'wb-mediaview' }, e('video', { controls: true, src: file.dataUrl }))
      else body = e(BinaryView, { file, openExternal: props.openExternal })
      return e('div', { className: 'wb-previewbody' }, body)
    }

    function Breadcrumbs(props) {
      const rootLabel = props.root && props.root.path ? baseName(props.root.path) : '/'
      const parts = props.file && props.root ? relativePath(props.file.path, props.root.path).split('/').filter(Boolean) : []
      const nodes = [e('button', { key: 'root', type: 'button', className: 'wb-crumb root' + (parts.length === 0 ? ' current' : ''), onClick: props.chooseRoot, title: props.root && props.root.path ? props.root.path : '选择目录' }, rootLabel)]
      parts.forEach((part, index) => {
        nodes.push(e('span', { key: 'sep-' + index, className: 'wb-crumbsep' }, chevronIcon(11)))
        nodes.push(e('span', { key: 'part-' + index, className: 'wb-crumb' + (index === parts.length - 1 ? ' current' : ''), title: part }, part))
      })
      return e('div', { className: 'wb-breadcrumbs' }, nodes)
    }

    function FileTab(props) {
      const [root, setRoot] = React.useState(null)
      const [rootLoading, setRootLoading] = React.useState(false)
      const [filter, setFilter] = React.useState('')
      const [file, setFile] = React.useState(null)
      const [treeOpen, setTreeOpen] = React.useState(true)
      const [revision, setRevision] = React.useState(0)
      const [mode, setMode] = React.useState('preview')
      const [openMenu, setOpenMenu] = React.useState(false)
      const rootSeq = React.useRef(0)
      const fileSeq = React.useRef(0)
      const resetTab = () => props.updateTab(props.id, { title: '文件', fileName: null, fileCategory: null })
      const loadRoot = (path, resetFile) => {
        const seq = rootSeq.current + 1; rootSeq.current = seq; setRootLoading(true)
        if (resetFile) { setRoot(null); setFile(null); setFilter(''); resetTab() }
        host.call('list', { path: path || '/' }).then((r) => {
          if (rootSeq.current !== seq) return
          if (r && r.ok) setRoot(r)
          else setRoot({ error: (r && r.error) || '目录加载失败', displayPath: path || '/', path: path || '/', entries: [] })
          setRootLoading(false); setRevision((old) => old + 1)
        }).catch((x) => { if (rootSeq.current === seq) { setRoot({ error: String(x), displayPath: path || '/', path: path || '/', entries: [] }); setRootLoading(false) } })
      }
      React.useEffect(() => { loadRoot('/', true) }, [])
      const chooseRoot = () => { if (workspaces !== undefined) workspaces.pickDirectory().then((path) => { if (path) loadRoot(path, true) }).catch(() => {}) }
      const openFile = (entry) => {
        const seq = fileSeq.current + 1; fileSeq.current = seq
        const initialMode = entry.category === 'json' ? 'structure' : entry.category === 'table' ? 'table' : entry.category === 'markdown' ? 'preview' : 'source'
        setMode(initialMode); setFile({ loading: true, path: entry.path, name: entry.name, kind: entry.category })
        props.updateTab(props.id, { title: entry.name, fileName: entry.name, fileCategory: entry.category })
        host.call('read', { path: entry.path }).then((r) => { if (fileSeq.current === seq) { const next = r && r.ok ? r : { path: entry.path, name: entry.name, kind: entry.category, error: (r && r.error) || '读取失败' }; setFile(next); const resolvedMode = next.kind === 'json' ? 'structure' : next.kind === 'table' ? 'table' : next.kind === 'markdown' ? 'preview' : 'source'; setMode(resolvedMode); props.updateTab(props.id, { title: entry.name, fileName: entry.name, fileCategory: next.kind }) } }).catch((x) => { if (fileSeq.current === seq) setFile({ path: entry.path, name: entry.name, kind: entry.category, error: String(x) }) })
      }
      const openPath = (path) => { if (path && workspaces !== undefined) workspaces.openPath(path).catch(() => {}) }
      const toggleMode = () => {
        if (!file || file.loading || file.error) return
        if (file.kind === 'markdown') setMode(mode === 'source' ? 'preview' : 'source')
        else if (file.kind === 'json') setMode(mode === 'source' ? 'structure' : 'source')
        else if (file.kind === 'table') setMode(mode === 'source' ? 'table' : 'source')
      }
      let modeLabel = null
      if (file && !file.loading && !file.error) {
        if (file.kind === 'markdown') modeLabel = mode === 'source' ? '查看预览' : '查看源代码'
        else if (file.kind === 'json') modeLabel = mode === 'source' ? '查看结构' : '查看源代码'
        else if (file.kind === 'table') modeLabel = mode === 'source' ? '查看表格' : '查看源代码'
      }
      const q = filter.toLowerCase()
      const entries = root === null ? null : sorted(q ? root.entries.filter((x) => x.type === 'directory' || String(x.name).toLowerCase().indexOf(q) >= 0) : root.entries)
      let main
      if (file === null) main = e('div', { className: 'wb-placeholder' }, e('div', { className: 'wb-ph-ico' }, folderOpenIcon(38)), e('div', { className: 'wb-ph-title' }, '未选择文件'))
      else if (file.loading) main = e('div', { className: 'wb-placeholder' }, e('div', { className: 'wb-ph-title' }, file.name))
      else if (file.error) main = e('div', { className: 'wb-error' }, file.error)
      else main = e(FilePreview, { file, mode, openExternal: () => openPath(file.path) })
      let treeContent
      if (root && root.error) treeContent = e('div', { className: 'wb-error' }, root.error)
      else if (entries === null) treeContent = e('div', { className: 'wb-tree-childstate', style: { paddingLeft: '14px' } }, '加载中…')
      else if (entries.length === 0) treeContent = e('div', { className: 'wb-tree-childstate', style: { paddingLeft: '14px' } }, q ? '无匹配项' : '空文件夹')
      else treeContent = entries.map((entry) => e(TreeNode, { key: revision + ':' + entry.path, entry, depth: 0, filter, selectedPath: file && file.path, openFile, revision }))
      const breadcrumbs = e(Breadcrumbs, { root, file: file && !file.loading ? file : null, chooseRoot })
      const sourceButton = modeLabel ? e('button', { type: 'button', className: 'wb-sourcebtn', onClick: toggleMode }, modeLabel) : null
      const folderButton = e('button', { type: 'button', className: 'wb-iconbtn', title: treeOpen ? '收起文件目录' : '展开文件目录', 'aria-label': treeOpen ? '收起文件目录' : '展开文件目录', onClick: () => setTreeOpen(!treeOpen) }, folderClosedIcon(18))
      let openMenuView = null
      if (openMenu) openMenuView = e(React.Fragment, null, e('div', { className: 'wb-menu-overlay', onClick: () => setOpenMenu(false) }), e('div', { className: 'wb-openmenu' }, e('div', { className: 'wb-openitem', onClick: () => { setOpenMenu(false); if (file) openPath(file.path) } }, externalIcon(), '使用系统应用打开'), e('div', { className: 'wb-openitem', onClick: () => { setOpenMenu(false); if (root) openPath(root.path) } }, folderClosedIcon(16), '打开所在目录')))
      const openControl = e('div', { className: 'wb-openwrap' }, e('div', { className: 'wb-opencontrol' }, e('button', { type: 'button', className: 'wb-openmain', disabled: !file || file.loading || !!file.error || workspaces === undefined, onClick: () => file && openPath(file.path) }, editorIcon(), e('span', null, '打开')), e('button', { type: 'button', className: 'wb-opendrop', disabled: !file || file.loading || !!file.error || workspaces === undefined, onClick: () => setOpenMenu(!openMenu), title: '打开方式' }, downIcon(11))), openMenuView)
      const toolbar = e('div', { className: 'wb-filetoolbar' }, breadcrumbs, e('div', { className: 'wb-fileactions' }, sourceButton, folderButton, openControl))
      let tree = null
      if (treeOpen) {
        const search = e('div', { className: 'wb-searchbox' }, searchIcon(), e('input', { className: 'wb-searchinput', value: filter, placeholder: '筛选文件…', onChange: (ev) => setFilter(ev.target.value) }), filter ? e('button', { type: 'button', className: 'wb-searchclear', title: '清除筛选', onClick: () => setFilter('') }, closeIcon(14)) : rootLoading ? e('span', { className: 'wb-spin' }, '◌') : null)
        tree = e('aside', { className: 'wb-filetree', 'aria-label': '文件目录' }, e('div', { className: 'wb-tree-searchbar' }, search), e('div', { className: 'wb-treelist', role: 'tree' }, treeContent))
      }
      return e('div', { className: 'wb-filetab' }, toolbar, e('div', { className: 'wb-filecontent' }, e('main', { className: 'wb-filemain' }, main), tree))
    }

    function ChatTab(props) {
      const [messages, setMessages] = React.useState([])
      const [input, setInput] = React.useState('')
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)
      const view = React.useRef(null)
      React.useEffect(() => { if (view.current) view.current.scrollTop = view.current.scrollHeight }, [messages, busy, error])
      const send = () => {
        const text = input.trim(); if (!text || busy) return
        const next = messages.concat([{ role: 'user', text }]); setMessages(next); setInput(''); setBusy(true); setError(null)
        if (messages.length === 0) props.updateTab(props.id, { title: text.length > 18 ? text.slice(0, 18) + '…' : text })
        host.call('chat-send', { messages: next }).then((r) => { if (r && r.ok) setMessages((old) => old.concat([{ role: 'assistant', text: r.text }])); else { if (r && r.partial) setMessages((old) => old.concat([{ role: 'assistant', text: r.partial }])); setError((r && r.error) || '侧边聊天请求失败') } setBusy(false) }).catch((x) => { setError(String(x)); setBusy(false) })
      }
      const clear = () => { if (!busy) { setMessages([]); setError(null); props.updateTab(props.id, { title: '侧边聊天' }) } }
      const messageView = messages.map((m, i) => e('div', { key: i, className: 'wb-msg ' + m.role }, e('div', { className: 'wb-msgrole' }, m.role === 'user' ? '你' : '助手'), e('div', { className: 'wb-msgbody' }, m.text)))
      if (messages.length === 0 && !busy) messageView.unshift(e('div', { key: 'empty', className: 'wb-placeholder' }, e('div', { className: 'wb-ph-ico' }, '◌'), e('div', { className: 'wb-ph-title' }, '侧边聊天')))
      if (busy) messageView.push(e('div', { key: 'busy', className: 'wb-chattyping' }, '正在思考…'))
      return e('div', { className: 'wb-chat' }, e('div', { className: 'wb-bar' }, e('span', { className: 'wb-ico' }, '◌'), e('span', { className: 'wb-path2' }, '侧边聊天'), e('button', { className: 'wb-btn', disabled: busy || messages.length === 0, onClick: clear }, '清空')), e('div', { className: 'wb-chatview', ref: view }, messageView), error ? e('div', { className: 'wb-error' }, error) : null, e('div', { className: 'wb-chatinputbar' }, e('textarea', { className: 'wb-chatinput', value: input, disabled: busy, placeholder: '发送消息', onChange: (ev) => setInput(ev.target.value), onKeyDown: (ev) => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); send() } } }), e('button', { className: 'wb-send', disabled: busy || !input.trim(), onClick: send }, '↑')))
    }
    function BrowserTab(props) {
      const [url, setUrl] = React.useState('')
      const [history, setHistory] = React.useState([])
      const [index, setIndex] = React.useState(-1)
      const [reload, setReload] = React.useState(0)
      const current = index >= 0 ? history[index] : null
      const label = (value) => value.replace(/^https?:\\/\\//, '')
      const go = () => { let value = url.trim(); if (!value) return; if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(value)) value = 'http://' + value; const next = history.slice(0, index + 1).concat([value]); setHistory(next); setIndex(next.length - 1); setUrl(value); props.updateTab(props.id, { title: label(value) }) }
      const move = (next) => { if (next < 0 || next >= history.length) return; setIndex(next); setUrl(history[next]); props.updateTab(props.id, { title: label(history[next]) }) }
      const bar = e('div', { className: 'wb-bar' }, e('button', { className: 'wb-btn', disabled: index <= 0, onClick: () => move(index - 1) }, '←'), e('button', { className: 'wb-btn', disabled: index >= history.length - 1, onClick: () => move(index + 1) }, '→'), e('button', { className: 'wb-btn', disabled: current === null, onClick: () => setReload(reload + 1) }, '⟳'), e('input', { className: 'wb-url', value: url, placeholder: '输入 URL', onChange: (ev) => setUrl(ev.target.value), onKeyDown: (ev) => { if (ev.key === 'Enter') go() } }), e('button', { className: 'wb-btn', onClick: go }, '打开'))
      const view = current === null ? e('div', { className: 'wb-placeholder' }, e('div', { className: 'wb-ph-ico' }, '◎'), e('div', { className: 'wb-ph-title' }, '新标签页')) : e('iframe', { className: 'wb-frame', key: current + reload, src: current, title: 'browser-preview' })
      return e('div', { className: 'wb-browser' }, bar, view)
    }
    function TerminalTab(props) {
      const [text, setText] = React.useState('')
      const [error, setError] = React.useState(null)
      const [input, setInput] = React.useState('')
      const [exited, setExited] = React.useState(false)
      const cursor = React.useRef(0)
      const view = React.useRef(null)
      React.useEffect(() => { let live = true; host.call('term-init', { id: props.id }).then((r) => { if (!live) return; if (r && r.ok) { cursor.current = r.cursor; setText(r.text); setExited(!!r.exited) } else setError((r && r.error) || '终端初始化失败') }).catch((x) => { if (live) setError(String(x)) }); const stop = ctx.interval(() => host.call('term-poll', { id: props.id, cursor: cursor.current }).then((r) => { if (!live || !r || !r.ok) return; cursor.current = r.cursor; if (r.text) setText((old) => r.reset ? r.text : (old + r.text).slice(-200000)); setExited(!!r.exited) }).catch(() => {}), 800); return () => { live = false; stop() } }, [props.id])
      React.useEffect(() => { if (view.current) view.current.scrollTop = view.current.scrollHeight }, [text])
      const send = (data) => host.call('term-write', { id: props.id, data }).catch(() => {})
      const run = () => { send(input + '\\r'); setInput('') }
      return e('div', { className: 'wb-term' }, e('pre', { className: 'wb-termview', ref: view }, text || (error ? '' : '终端启动中…')), error ? e('div', { className: 'wb-error' }, error) : null, exited && !error ? e('div', { className: 'wb-hint' }, '进程已退出') : null, e('div', { className: 'wb-termbar' }, e('span', { className: 'wb-prompt' }, '>'), e('input', { className: 'wb-terminput', value: input, placeholder: '输入命令', onChange: (ev) => setInput(ev.target.value), onKeyDown: (ev) => { if (ev.key === 'Enter') run(); else if (ev.key === 'c' && ev.ctrlKey) send('\\x03') } }), e('button', { className: 'wb-btn', onClick: () => send('\\x03') }, '中断'), e('button', { className: 'wb-btn', onClick: run }, '执行')))
    }

    function Panel() {
      const [tabs, setTabs] = React.useState([])
      const [active, setActive] = React.useState(null)
      const [menu, setMenu] = React.useState(false)
      const count = React.useRef(0)
      const add = (type) => { count.current += 1; const id = type + '-' + count.current; const number = tabs.filter((x) => x.type === type).length; setTabs(tabs.concat([{ id, type, title: titleFor(type) + (number ? ' ' + (number + 1) : ''), fileName: null, fileCategory: null }])); setActive(id); setMenu(false) }
      const close = (id) => { const old = tabs.find((x) => x.id === id); if (old && old.type === 'terminal') host.call('term-close', { id }).catch(() => {}); const next = tabs.filter((x) => x.id !== id); setTabs(next); if (active === id) setActive(next.length ? next[next.length - 1].id : null) }
      const updateTab = (id, patch) => setTabs((old) => old.map((x) => x.id === id ? Object.assign({}, x, patch) : x))
      const item = (type, text, shortcut) => e('div', { key: type, className: 'wb-menuitem', onClick: () => add(type) }, e('span', { className: 'wb-ico' }, typeIcon(type)), text, shortcut ? e('span', { className: 'wb-kbd' }, shortcut) : null)
      const items = () => [item('file', '文件', 'Ctrl+P'), item('chat', '侧边聊天', null), item('browser', '浏览器', 'Ctrl+T'), item('terminal', '终端', null)]
      const pane = (tab) => { let content; if (tab.type === 'file') content = e(FileTab, { id: tab.id, updateTab }); else if (tab.type === 'chat') content = e(ChatTab, { id: tab.id, updateTab }); else if (tab.type === 'browser') content = e(BrowserTab, { id: tab.id, updateTab }); else content = e(TerminalTab, { id: tab.id }); return e('div', { key: tab.id, className: 'wb-tabpane', style: { display: tab.id === active ? 'flex' : 'none' } }, content) }
      const tabNodes = tabs.map((tab) => { const icon = tab.type === 'file' && tab.fileName ? fileTypeIcon(tab.fileName, tab.fileCategory, 17) : typeIcon(tab.type); return e('div', { key: tab.id, className: 'wb-tab2' + (tab.id === active ? ' active' : ''), onClick: () => setActive(tab.id), title: tab.title }, e('span', { className: 'wb-ico' }, icon), e('span', { className: 'wb-tabtitle' }, tab.title), e('span', { className: 'wb-tabx', onClick: (ev) => { ev.stopPropagation(); close(tab.id) } }, closeIcon(14))) })
      const menuView = menu ? e(React.Fragment, null, e('div', { className: 'wb-menu-overlay', onClick: () => setMenu(false) }), e('div', { className: 'wb-menu' }, items())) : null
      const header = e('div', { className: 'wb-tabs' }, e('div', { className: 'wb-tabstrip' }, tabNodes), e('div', { className: 'wb-menuwrap' }, e('button', { className: 'wb-plus', onClick: () => setMenu(!menu), title: '新建标签页' }, plusIcon(16)), menuView), e('button', { className: 'wb-paneltoggle', onClick: () => setPanel(false), title: '折叠右侧面板', 'aria-label': '折叠右侧面板' }, panelIcon()))
      const body = tabs.length === 0 ? e('div', { className: 'wb-empty' }, items()) : tabs.map(pane)
      return e('div', { className: 'wb-root' }, header, e('div', { className: 'wb-body' }, body))
    }

    slots.inject('details', () => slots.register({ name: 'details', priority: -1 }, () => e(Panel)))
    slots.inject('conversation.session.header.utilities', () => slots.register({ name: 'conversation.session.header.utilities', id: 'workbench-utility', order: 20 }, () => e('button', { className: 'wb-openbtn', onClick: togglePanel, title: '展开或折叠右侧面板', 'aria-label': '展开或折叠右侧面板' }, panelIcon())))
    setPanel(true)
  },
}

