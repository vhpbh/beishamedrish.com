/* Navigation and accessible enhancements; original application owns all data. */
function emptyStateArt(name, compact = false) {
  const names = ['chavruta-empty','chavruta-no-match','learning-empty','notebook-empty','chat-list-empty','chat-messages-empty','notifications-empty','search-no-results','archive-empty','calendar-empty','leaderboard-empty','shop-empty','followers-empty','lessons-empty','completions-empty','sharing-empty','streak-empty','thread-empty'];
  if (!names.includes(name)) return '';
  return `<img class="m3-empty-art${compact ? ' m3-empty-art-compact' : ''}" src="assets/empty-states/${name}.webp" width="1152" height="864" alt="" aria-hidden="true" loading="lazy" decoding="async">`;
}

document.addEventListener('DOMContentLoaded', () => {
  replaceInterfaceEmojis();
  document.addEventListener('keydown', event => {
    const productDialog = document.querySelector('.m3-product-overlay');
    if(event.key === 'Escape' && productDialog && !['auth-overlay','customAlertModal'].some(id=>{const el=document.getElementById(id);return el && getComputedStyle(el).display !== 'none';})) {
      closeShopModal(productDialog);return;
    }
    const addDialog = document.getElementById('add-dialog-modal');
    if (addDialog && getComputedStyle(addDialog).display !== 'none' &&
        !['auth-overlay','customAlertModal'].some(id => {const el=document.getElementById(id);return el && getComputedStyle(el).display !== 'none';})) {
      if(event.key === 'Escape') {event.preventDefault();closeAddDialog();return;}
      if(event.key === 'Tab') {
        const focusable=[...addDialog.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]')].filter(el=>el.getClientRects().length && !el.disabled);
        const first=focusable[0],last=focusable.at(-1);
        if(event.shiftKey && document.activeElement===first){event.preventDefault();last?.focus();}
        else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first?.focus();}
      }
    }
    if(event.key === 'Escape') {
      const auth = document.getElementById('auth-overlay');
      if(auth && getComputedStyle(auth).display !== 'none') auth.style.display = 'none';
    }
  });
  if (!document.body.classList.contains('m3-app') && localStorage.getItem('torahApp_darkMode') === 'true') document.body.classList.add('dark-mode','dark');
  const date = document.getElementById('m3-date');
  if (date) date.textContent = new Intl.DateTimeFormat('he-IL', {day:'numeric', month:'long', year:'numeric'}).format(new Date());
  const main = document.getElementById('main-content');
  const syncNavigation = () => {
    const active = document.querySelector('.screen.active');
    const screen = active?.id.replace('screen-', '');
    document.querySelectorAll('.m3-nav-link[data-screen]').forEach(link => {
      if (link.dataset.screen === screen) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('.floating-nav-item').forEach(link => {
      const selected = link.getAttribute('onclick')?.includes(`'${screen}'`);
      link.classList.toggle('active', Boolean(selected));
      if(selected) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
  };
  if(main) {
    const observer = new MutationObserver(syncNavigation);
    main.querySelectorAll('.screen').forEach(screen => observer.observe(screen,{attributes:true,attributeFilter:['class']}));
  }
  syncNavigation();
  // Existing navigation divs now support keyboard input too.
  document.querySelectorAll('.floating-nav-item, .add-menu-item, #notif-container').forEach(el => {
    el.tabIndex = 0;
    el.setAttribute('role','button');
    el.addEventListener('keydown', event => {
      if(event.key === 'Enter' || event.key === ' ') {event.preventDefault(); el.click();}
    });
  });
  document.querySelectorAll('button[title]').forEach(el => {
    if(!el.getAttribute('aria-label')) el.setAttribute('aria-label',el.title);
  });
  // Keep original styles ahead of the theme even when Tailwind injects its stylesheet.
  const theme=document.querySelector('link[href^="material3.css"]');
  if(theme) document.head.append(theme);
});

// Convert decorative emoji in initial and dynamically rendered interface text.
// Editing fields and user-authored chat text retain their original contents.
function replaceInterfaceEmojis() {
  const icons = {
    '📜':'description','🔒':'lock','🔓':'lock_open','👍':'thumb_up',
    '🎉':'celebration','👑':'workspace_premium','📝':'edit_note','📖':'menu_book',
    '🍪':'cookie','😉':'sentiment_satisfied','☁':'cloud','✦':'auto_awesome',
    '📬':'mark_email_unread','💡':'lightbulb','🔍':'search','🎯':'track_changes',
    '💾':'save','📊':'bar_chart','📥':'download','🤖':'smart_toy','🗑':'delete',
    '🎰':'confirmation_number','🔧':'build','🧊':'ac_unit','🔥':'local_fire_department',
    '❌':'close','🎁':'redeem','🎊':'celebration','✨':'auto_awesome','🏆':'emoji_events',
    '📚':'library_books','🥂':'celebration','🎗':'workspace_premium','🌟':'star',
    '🎆':'celebration','⚠':'warning_amber','📢':'campaign','💬':'chat_bubble_outline',
    '💻':'computer','🔗':'link','👥':'group','📋':'assignment','📩':'mail','❓':'help_outline',
    '✓':'check','✕':'close','©':'copyright','®':'copyright','™':'copyright'
  };
  const pattern = /\p{Extended_Pictographic}(?:[\uFE0E\uFE0F]|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:[\uFE0E\uFE0F]|\p{Emoji_Modifier})?)*|[\u2713\u2715\u2726]/gu;
  const excluded='script,style,textarea,input,select,[contenteditable],.m3-ui-icon,.material-icons-round,.chat-messages-area,#chat-main-area,.msg-text,.message-content,[data-user-content]';
  function convert(root) {
    if(root.nodeType!==Node.TEXT_NODE && root.nodeType!==Node.ELEMENT_NODE) return;
    if(root.nodeType===Node.ELEMENT_NODE && root.closest(excluded)) return;
    const nodes=[];
    if(root.nodeType===Node.TEXT_NODE) nodes.push(root);
    else {
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()) nodes.push(walker.currentNode);
    }
    for(const node of nodes) {
      if(!node.parentElement || node.parentElement.closest(excluded)) continue;
      pattern.lastIndex=0;
      const matches=[...node.textContent.matchAll(pattern)];
      if(!matches.length) continue;
      const fragment=document.createDocumentFragment();let offset=0;
      for(const match of matches) {
        fragment.append(document.createTextNode(node.textContent.slice(offset,match.index)));
        const icon=document.createElement('span');
        icon.className='material-icons-round m3-ui-icon';
        icon.setAttribute('aria-hidden','true');
        icon.textContent=icons[match[0].replace(/[\uFE0E\uFE0F]/g,'')] || 'auto_awesome';
        const button=node.parentElement.closest('button');
        if(button && button.textContent.trim()===match[0] && !button.hasAttribute('aria-label')) button.setAttribute('aria-label',icon.textContent.replaceAll('_',' '));
        fragment.append(icon);offset=match.index+match[0].length;
      }
      fragment.append(document.createTextNode(node.textContent.slice(offset)));
      node.replaceWith(fragment);
    }
  }
  convert(document.body);
  new MutationObserver(records=>{
    for(const record of records) {
      if(record.type==='characterData') convert(record.target);
      else record.addedNodes.forEach(convert);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true});
}
