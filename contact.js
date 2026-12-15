/* 급식 상담 신청: 적은 내용을 문자로 보냄 (휴대폰은 문자 앱, PC는 내용 복사) */
(function(){
  /* 카카오톡 채널 주소가 나오면 아래 따옴표 안에 넣기만 하면 카톡 단추가 켜지고 문자 단추 자리를 대신함 (예: 'https://pf.kakao.com/_xxxx/chat') */
  var KAKAO='https://pf.kakao.com/_xagxhDX/chat';
  if(KAKAO){var ks=document.querySelectorAll('.q-kakao'),ss=document.querySelectorAll('.q-sms');for(var a=0;a<ks.length;a++){ks[a].href=KAKAO;ks[a].target='_blank';ks[a].rel='noopener';ks[a].hidden=false;var kb=ks[a].querySelector('b');if(kb)kb.textContent='카카오톡 상담';var km=ks[a].querySelector('small');if(km)km.textContent='채팅 09~18시';}for(var b=0;b<ss.length;b++)ss[b].hidden=true;}
  var TEL='01083488416', TELD='010-8348-8416';
  var ua=navigator.userAgent, phone=/Android|iPhone|iPad|iPod/i.test(ua);
  var forms=document.querySelectorAll('form.form');
  for(var i=0;i<forms.length;i++)(function(f){
    var msg=f.querySelector('.fmsg'), btn=f.querySelector('button');
    if(!phone){btn.textContent='신청 내용 복사하기';var n=f.querySelector('.fnote');if(n)n.innerHTML='복사한 내용을 <a href="sms:'+TEL+'">'+TELD+'</a>로 문자 보내 주시면 담당자가 바로 연락드립니다. 전화도 같은 번호입니다.';}
    function say(t,err){msg.textContent=t;msg.className='fmsg'+(err?' err':'');}
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var tel=f.elements['연락처'];
      if(!tel.value.replace(/\D/g,'')){say('연락처를 적어 주세요. 그래야 연락드릴 수 있습니다.',1);tel.focus();return;}
      var area=f.getAttribute('data-area'), lines=['[제일푸드시스템 급식 상담 신청'+(area?' · '+area:'')+']'];
      for(var k=0;k<f.elements.length;k++){var el=f.elements[k];if(el.name&&el.value.trim())lines.push(el.name+': '+el.value.trim());}
      var body=lines.join('\n');
      if(phone){
        say('문자 앱이 열리면 보내기만 눌러 주세요.');
        location.href='sms:'+TEL+(/iPhone|iPad|iPod/i.test(ua)?'&':'?')+'body='+encodeURIComponent(body);
        return;
      }
      var done=function(){say('신청 내용을 복사했습니다. '+TELD+'로 문자를 보내 주시거나 전화 주세요.');};
      var manual=function(){say('아래 번호로 전화 주시면 바로 상담해 드립니다. '+TELD,1);};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(body).then(done,manual);}
      else{try{var t=document.createElement('textarea');t.value=body;document.body.appendChild(t);t.select();document.execCommand('copy');document.body.removeChild(t);done();}catch(x){manual();}}
    });
  })(forms[i]);
})();
