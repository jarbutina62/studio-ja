'use strict';
// Les exemples partagent uniquement l’état de cette page, sans compte ni stockage.
(()=>{
  const apps=$('#applications');
  const screen=$('#ecran-appli');
  const shortViewport=matchMedia('(max-width:760px)');
  function reveal(target){
    target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
  }
  function selectApp(name){
    apps.dataset.active=name;
    $$('.app-list button').forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.app===name));
    });
    $$('.screen').forEach(page=>page.hidden=page.id!==name);
    $('#similar').dataset.reference=$('#'+name+' h3').textContent;
  }
  $$('[data-app]').forEach(button=>button.onclick=()=>{
    selectApp(button.dataset.app);
    if(shortViewport.matches)screen.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
  });
  selectApp('relais');
  $('.next-demo').onclick=event=>{
    event.preventDefault();
    const project=$('.work-tabs [aria-pressed="true"]').dataset.d;
    if(project==='altitude')prepareSlot('balade');
    selectApp({quai:'relais',epure:'halo',altitude:'creneau',tempo:'creneau'}[project]);
    reveal(screen);
  };
  function visit(name){
    showDemo(name);
    if(name==='epure')$('#epure .switch button').click();
    reveal($('.show-frame'));
  }

  // Relais. La position et le tracé progressent sur le même itinéraire SVG.
  const path=$('#itineraire'),line=$('.covered'),car=$('#noa');
  const length=path.getTotalLength(), dispatch=$('#dispatch');
  const stages=[
    ['Panne signalée','Une voiture est immobilisée sur le quai. Noa est au garage.','Envoyer Noa'],
    ['Noa est en route','Le client suit le véhicule jusqu’au Vieux Port.','Aller à l’arrivée'],
    ['Noa est sur place','La voiture peut repartir. Une révision reste à prévoir au garage.','Prévoir une révision']
  ];
  let stage=0,frame;
  function locate(fraction){
    const p=path.getPointAtLength(length*fraction);
    car.setAttribute('transform','translate('+p.x+' '+p.y+')');
    line.setAttribute('stroke-dasharray',(fraction*length)+' '+(length+1));
  }
  function road(state){
    cancelAnimationFrame(frame);
    stage=state;
    const [title,detail,action]=stages[stage];
    $('.road-info h4').textContent=title;
    $('.road-info p').textContent=detail;
    dispatch.firstChild.textContent=action+' ';
    locate(stage===2?1:0);
    if(stage!==1)return;
    const start=performance.now();
    function advance(now){
      const f=Math.min(1,Math.max(0,(now-start)/6500));
      if(f>=1||reduced.matches){road(2);return}
      locate(f);
      frame=requestAnimationFrame(advance);
    }
    frame=requestAnimationFrame(advance);
  }
  dispatch.onclick=()=>{
    if(stage<2){road(stage+1);return}
    prepareSlot('garage');
    selectApp('creneau');
    $('#activity').focus({preventScroll:true});
  };
  $('#relais .repeat').onclick=()=>road(0);
  road(0);

  // Un rendez-vous fictif à la fois, partagé entre Créneau et Tempo.
  const activity=$('#activity'), booking=$('#booking-view'), receipt=$('#booked');
  const servicesByPlace={
    garage:['Garage de Noa','serveurs','Révision au garage','Noa'],
    visite:['Villa Solène','villa','Visite de la villa','Épure'],
    balade:['Altitude','altitude','Sortie guidée','Altitude']
  };
  let routeName=routes[activeRoute][0];
  function updatePlace(){
    const [place,photo]=servicesByPlace[activity.value];
    $('#booking-place').textContent=activity.value==='balade'?routeName:place;
    $('.cover img').src=''+photo+'.webp?v=3';
  }
  function prepareSlot(type){
    activity.value=type;
    routeName=routes[activeRoute][0];
    booking.hidden=false;
    receipt.hidden=true;
    updatePlace();
    $('#book').firstChild.textContent=$('.tasks .from-booking')?'Remplacer le créneau ':'Ajouter au planning ';
  }
  activity.onchange=()=>{routeName=routes[activeRoute][0];updatePlace()};
  $('#book').onclick=()=>{
    const hour=$('[name=horaire]:checked').value;
    const [, ,task,owner]=servicesByPlace[activity.value];
    const label=document.createElement('label');
    label.className='from-booking';
    label.dataset.hour=hour.substring(0,2);
    const description=activity.value==='balade'?routeName:task;
    for(const [tag,value] of [['input',''],['span',hour],['strong',description],['small',owner]]){
      const node=document.createElement(tag);
      if(tag==='input')node.type='checkbox';
      else node.textContent=value;
      label.append(node);
    }
    $('.tasks .from-booking')?.remove();
    const later=$$('.tasks label').find(row=>row.dataset.hour>label.dataset.hour);
    $('.tasks').insertBefore(label,later||null);
    dayProgress();
    $('#slot-description').textContent=description+' · Demain à '+hour;
    booking.hidden=true;
    receipt.hidden=false;
    $('#booked h4').focus({preventScroll:true});
  };
  $('#modify').onclick=()=>{
    booking.hidden=false;
    receipt.hidden=true;
    $('#book').firstChild.textContent='Remplacer le créneau ';
    $('#activity').focus({preventScroll:true});
  };
  $('#cancel').onclick=()=>{
    $('.tasks .from-booking')?.remove();
    dayProgress();
    prepareSlot(activity.value);
    $('#activity').focus({preventScroll:true});
  };
  $('#to-tempo').onclick=()=>visit('tempo');

  // Halo. La maquette du téléphone et la grande vue Épure utilisent le même réglage.
  const sw=$('#light'),slider=$('#slider'),modes=$$('.scenes button');
  const ambiances=[['#ffb765',70],['#6885ff',26],['#ca73ff',56]];
  let mode=0,previous=70;
  function illuminate(value){
    const on=value>0;
    sw.setAttribute('aria-checked',String(on));
    if(on)previous=value;
    slider.value=value;
    slider.setAttribute('aria-valuetext',value+' %');
    slider.style.setProperty('--level',value+'%');
    $('.lux output').textContent=value+' %';
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode&&on)));
    for(const room of $$('.room,.salon')){
      room.style.setProperty('--light',String(.26+value*.0105));
      room.style.setProperty('--glow',ambiances[mode][0]);
      room.style.setProperty('--strength',on ? (mode === 0 ? .12 : .65) : 0);
    }
  }
  sw.onclick=()=>illuminate(Number(slider.value)?0:previous);
  slider.oninput=()=>illuminate(Number(slider.value));
  modes.forEach((button,i)=>button.onclick=()=>{mode=i;illuminate(ambiances[i][1])});
  $('#to-epure').onclick=()=>visit('epure');
  illuminate(70);
})();
