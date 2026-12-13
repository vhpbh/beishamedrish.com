/* Shared header positioning and icon rendering for all application documents. */
const MATERIAL_ICON_MAP = {
  ad:'campaign','angle-double-left':'keyboard_double_arrow_left','angle-double-right':'keyboard_double_arrow_right',archive:'inventory_2','arrow-left':'arrow_back','arrow-right':'arrow_forward',at:'alternate_email',ban:'block',bell:'notifications',bold:'format_bold',bolt:'bolt',book:'book_2','book-open':'menu_book','box-open':'inventory_2',bullhorn:'campaign','calendar-alt':'calendar_month','calendar-check':'event_available','chalkboard-teacher':'co_present','chart-bar':'bar_chart','chart-pie':'pie_chart',check:'check','check-circle':'check_circle','chevron-down':'expand_more','chevron-left':'chevron_left','chevron-up':'expand_less',circle:'circle','circle-notch':'progress_activity','circle-xmark':'cancel','clipboard-list':'assignment',clock:'schedule',coins:'toll',columns:'view_column',comment:'chat_bubble_outline','comment-dots':'chat','comment-slash':'speaker_notes_off',comments:'forum',compress:'close_fullscreen','compress-arrows-alt':'close_fullscreen',crown:'workspace_premium',database:'database',desktop:'desktop_windows',dice:'casino','dice-d6':'casino',dove:'spa',download:'download',edit:'edit',ellipsis:'more_horiz','ellipsis-v':'more_vert',envelope:'mail',eraser:'ink_eraser','exclamation-circle':'error','exclamation-triangle':'warning',expand:'open_in_full','expand-arrows-alt':'open_in_full','external-link-alt':'open_in_new',eye:'visibility','eye-slash':'visibility_off','feather-alt':'history_edu',film:'movie',fire:'local_fire_department',flag:'flag',font:'text_fields',gavel:'gavel',gem:'diamond',gift:'redeem','glass-cheers':'celebration',globe:'language','graduation-cap':'school',hand:'front_hand','hand-holding-usd':'volunteer_activism','hand-paper':'front_hand',headset:'support_agent',heart:'favorite',highlighter:'ink_highlighter',history:'history',home:'home','hourglass-half':'hourglass_top',image:'image',inbox:'inbox','info-circle':'info',italic:'format_italic','layer-group':'layers',lightbulb:'lightbulb',link:'link','list-ul':'format_list_bulleted',lock:'lock','lock-open':'lock_open','mail-bulk':'mark_email_unread','map-marker-alt':'location_on','map-signs':'signpost',medal:'workspace_premium',microphone:'mic','microphone-slash':'mic_off',minus:'remove',moon:'dark_mode','network-wired':'hub','paint-brush':'brush','paper-plane':'send',pen:'edit',phone:'call','phone-slash':'call_end',play:'play_arrow','play-circle':'play_circle',plus:'add','plus-circle':'add_circle','question-circle':'help',radiation:'sensors',reply:'reply',robot:'smart_toy','satellite-dish':'satellite_alt',save:'save',scroll:'description',search:'search','share-alt':'share','shield-alt':'shield','sign-in-alt':'login','sign-out-alt':'logout','spell-check':'spellcheck',spinner:'progress_activity',star:'star','sticky-note':'sticky_note_2',store:'storefront',sun:'light_mode','sync-alt':'sync','th-large':'grid_view','thumbs-down':'thumb_down','thumbs-up':'thumb_up','ticket-alt':'confirmation_number',times:'close','times-circle':'cancel',tools:'construction',trash:'delete','trash-alt':'delete',trophy:'emoji_events',underline:'format_underlined',user:'person','user-circle':'account_circle','user-edit':'manage_accounts','user-friends':'group','user-minus':'person_remove','user-plus':'person_add','user-secret':'person_search','user-shield':'admin_panel_settings',users:'groups','users-cog':'manage_accounts',video:'videocam','video-slash':'videocam_off','volume-mute':'volume_off',wrench:'build',filter:'filter_alt',award:'workspace_premium',certificate:'verified',tag:'sell'
};

function renderVectorIcon(icon) {
  const name = icon.textContent.trim();
  if (!/^[a-z][a-z0-9_]*$/.test(name)) return;
  if (icon.dataset.m3Vector !== name) icon.dataset.m3Vector = name;
  if (!icon.classList.contains('m3-vector-icon')) icon.classList.add('m3-vector-icon');
}

function toggleZuzimHelp(event) {
  event.stopPropagation();
  const trigger=event.currentTarget || event.target.closest('.m3-balance-trigger');
  const wrapper=trigger.closest('.zuzim-tooltip-wrapper');
  const open=wrapper.classList.toggle('is-open');
  if(open) delete wrapper.dataset.helpDismissed;
  else wrapper.dataset.helpDismissed='true';
  trigger.setAttribute('aria-expanded',String(open));
}

document.addEventListener('DOMContentLoaded', () => {
  const updateAction = action => {
    if(action.closest('button') && action.tagName!=='BUTTON') return;
    const close=action.classList.contains('close-modal') || (action.tagName==='BUTTON' && ['×','✕'].includes(action.textContent.trim()));
    if(close) {
      if(action.textContent!=='close') action.textContent='close';
      action.classList.add('material-icons-round');
      renderVectorIcon(action);
      if(!action.hasAttribute('aria-label')) action.setAttribute('aria-label','סגירת החלון');
    } else if(action.classList.contains('clear-search-btn')) action.setAttribute('aria-label','ניקוי החיפוש');
    if(action.tagName!=='BUTTON' && action.hasAttribute('onclick')) {action.tabIndex=0;action.setAttribute('role','button');}
  };
  document.addEventListener('click',event=>{
    document.querySelectorAll('.zuzim-tooltip-wrapper.is-open').forEach(wrapper=>{
      if(!wrapper.contains(event.target)) {wrapper.classList.remove('is-open');wrapper.querySelector('button').setAttribute('aria-expanded','false');}
    });
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape') document.querySelectorAll('.zuzim-tooltip-wrapper.is-open').forEach(wrapper=>{
      wrapper.classList.remove('is-open');wrapper.dataset.helpDismissed='true';wrapper.querySelector('button').setAttribute('aria-expanded','false');
    });
  });
  document.addEventListener('pointerout',event=>{
    const wrapper=event.target.closest('.zuzim-tooltip-wrapper');
    if(wrapper && !wrapper.contains(event.relatedTarget)) delete wrapper.dataset.helpDismissed;
  });
  const updateIcon = icon => {
    const name=[...icon.classList].find(cls=>cls.startsWith('fa-') && !['fa-spin','fa-fw','fa-lg','fa-2x','fa-3x','fa-4x','fa-5x','fa-pulse'].includes(cls))?.slice(3);
    if(!name) return;
    const glyph=MATERIAL_ICON_MAP[name] || 'circle';
    if(icon.textContent!==glyph) icon.textContent=glyph;
    if(!icon.classList.contains('m3-symbol-icon')) icon.classList.add('m3-symbol-icon');
    renderVectorIcon(icon);
    if(icon.hasAttribute('title')) {
      if(!icon.hasAttribute('aria-label')) icon.setAttribute('aria-label',icon.title);
      icon.setAttribute('role','img');
    } else if(!icon.hasAttribute('aria-label')) icon.setAttribute('aria-hidden','true');
    const button=icon.closest('button');
    if(button && !button.hasAttribute('aria-label')) {
      const labels={close:'סגירה',add:'הוספה',remove:'הפחתה',search:'חיפוש',more_vert:'אפשרויות נוספות',send:'שליחה',delete:'מחיקה',arrow_back:'חזרה',arrow_forward:'חזרה',edit:'עריכה',open_in_full:'הרחבה',close_fullscreen:'הקטנה',check:'אישור',sync:'רענון'};
      if(button.title) button.setAttribute('aria-label',button.title);
      else if(button.textContent.trim()===glyph) button.setAttribute('aria-label',labels[glyph] || glyph.replaceAll('_',' '));
    }
    if(!button && icon.hasAttribute('onclick')) {
      icon.removeAttribute('aria-hidden');icon.tabIndex=0;icon.setAttribute('role','button');
      if(!icon.hasAttribute('aria-label')) icon.setAttribute('aria-label',({close:'סגירה',delete:'מחיקה',edit:'עריכה',reply:'תגובה',visibility:'צפייה'}[glyph] || icon.title || glyph.replaceAll('_',' ')));
    }
    if(!MATERIAL_ICON_MAP[name]) icon.dataset.unmappedIcon=name;
    else if(icon.hasAttribute('data-unmapped-icon')) delete icon.dataset.unmappedIcon;
  };
  const scan = root => {
    if(root.nodeType===Node.TEXT_NODE) {
      if(root.parentElement?.matches('.material-icons-round,.m3-symbol-icon')) renderVectorIcon(root.parentElement);
      return;
    }
    if(root.nodeType!==Node.ELEMENT_NODE) return;
    if(root.matches('i[class*="fa-"]')) updateIcon(root);
    root.querySelectorAll('i[class*="fa-"]').forEach(updateIcon);
    if(root.matches('.material-icons-round,.m3-symbol-icon')) renderVectorIcon(root);
    root.querySelectorAll('.material-icons-round,.m3-symbol-icon').forEach(renderVectorIcon);
    if(root.matches('.close-modal[onclick],.clear-search-btn[onclick],span.material-icons-round[onclick],button')) updateAction(root);
    root.querySelectorAll('.close-modal[onclick],.clear-search-btn[onclick],span.material-icons-round[onclick],button').forEach(updateAction);
  };
  scan(document.body);
  document.addEventListener('keydown',event=>{
    if(event.target.matches('.m3-symbol-icon[role="button"],.close-modal[role="button"],.clear-search-btn[role="button"],span.material-icons-round[role="button"]') && ['Enter',' '].includes(event.key)) {event.preventDefault();event.target.click();}
  });
  new MutationObserver(records=>{
    for(const record of records) {
      if(record.type==='attributes') {
        if(record.target.matches('i[class*="fa-"]')) updateIcon(record.target);
        if(record.target.matches('.material-icons-round,.m3-symbol-icon')) renderVectorIcon(record.target);
      } else if(record.type==='characterData') scan(record.target);
      else record.addedNodes.forEach(scan);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});

  const panels=[['grid-menu-dropdown','grid-menu-btn',336],['profile-dropdown','headerProfileBtn',320],['notif-dropdown','notif-container',340],['searchDropdown','generalSearchInput',600]]
    .map(([id,trigger,width])=>({panel:document.getElementById(id),trigger:document.getElementById(trigger),width,open:false}))
    .filter(item=>item.panel && item.trigger);
  if(!panels.length) return;
  const setStyle=(element,key,value)=>{if(element.style.getPropertyValue(key)!==value) element.style.setProperty(key,value);};
  const position = item => {
    const {panel,trigger}=item;
    const viewport=window.visualViewport;
    const width=viewport?.width || innerWidth;
    const height=viewport?.height || innerHeight;
    const offsetTop=viewport?.offsetTop || 0;
    const header=document.getElementById('mainHeader').getBoundingClientRect();
    const anchor=(panel.id==='searchDropdown'?trigger.closest('.header-search-input-wrapper'):trigger).getBoundingClientRect();
    const minLeft=Math.max(12,header.left+12);
    const maxRight=Math.min(width-12,header.right-12);
    const desiredWidth=width<651?360:panel.id==='searchDropdown'?Math.max(320,anchor.width):item.width;
    const panelWidth=Math.min(desiredWidth,Math.max(0,maxRight-minLeft));
    const top=header.bottom+8;
    const left=width<651 ? (width-panelWidth)/2 : Math.max(minLeft,Math.min(anchor.left,maxRight-panelWidth));
    setStyle(panel,'--m3-menu-top',`${top+offsetTop}px`);
    setStyle(panel,'--m3-menu-left',`${left}px`);
    setStyle(panel,'--m3-menu-width',`${panelWidth}px`);
    setStyle(panel,'--m3-menu-height',`${Math.max(120,height-top-(width<=1000?96:16))}px`);
    panel.classList.add('m3-header-panel');
    panel.querySelectorAll('[onclick]:not(button):not(a):not(input)').forEach(action=>{
      if(action.classList.contains('profile-menu-item') || action.parentElement===panel) {
        action.tabIndex=0;
        action.setAttribute('role','button');
      }
    });
    document.querySelectorAll('#darkModeSwitch').forEach(input=>input.checked=document.body.classList.contains('dark-mode'));
  };
  const close=item=>{
    if(item.panel.id==='searchDropdown') closeSearchDropdown();
    else item.panel.style.display='none';
    item.trigger.setAttribute('aria-expanded','false');
    item.open=false;
  };
  for(const item of panels) {
    item.trigger.setAttribute('aria-expanded','false');
    item.trigger.setAttribute('aria-controls',item.panel.id);
    if(item.panel.id==='profile-dropdown') item.panel.addEventListener('click',event=>{
      const action=event.target.closest('[onclick]');
      if(action && action!==item.panel && item.panel.contains(action)) queueMicrotask(()=>close(item));
    });
    new MutationObserver(()=>{
      const open=item.panel.style.display!=='none' && getComputedStyle(item.panel).display!=='none';
      if(open && !item.open) {
        panels.filter(other=>other!==item && other.open).forEach(close);
        item.open=true;
        position(item);
      }
      if(!open) item.open=false;
      item.trigger.setAttribute('aria-expanded',String(open));
    }).observe(item.panel,{attributes:true,attributeFilter:['style','class'],childList:true});
  }
  const reposition=()=>panels.filter(item=>item.open).forEach(position);
  window.addEventListener('resize',reposition);
  window.visualViewport?.addEventListener('resize',reposition);
  document.addEventListener('click',event=>{
    for(const item of panels) {
      if(item.open && !item.panel.contains(event.target) && !item.trigger.contains(event.target)) close(item);
    }
  });
  document.addEventListener('keydown',event=>{
    const active=panels.find(item=>item.open);
    if(!active) return;
    if(event.key==='Escape') {event.preventDefault();close(active);active.trigger.focus();}
    const action=event.target.closest('[role="button"][onclick]');
    if(active.panel.contains(action) && ['Enter',' '].includes(event.key)) {event.preventDefault();action.click();}
  });
});
