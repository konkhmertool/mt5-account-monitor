'use strict';
(function(){
  const container=document.getElementById('tvWidgetContainer');
  const loading=document.getElementById('tvLoading');
  const selector=document.getElementById('tvSymbolSelector');
  if(!container || !selector)return;

  const symbols=[
    {label:'XAUUSD',ticker:'OANDA:XAUUSD',icon:'🟡'},
    {label:'BTCUSDT',ticker:'BINANCE:BTCUSDT',icon:'₿'},
	{label:'ETHUSDT',ticker:'BINANCE:ETHUSDT',icon:'💠'},    
    {label:'BNBUSDT',ticker:'BINANCE:BNBUSDT',icon:'🟡'},
    {label:'DX1!',ticker:'ICEUS:DX1!',icon:'💵'},
    {label:'USOIL',ticker:'TVC:USOIL',icon:'🛢️'},
    {label:'XAUUSDT.P',ticker:'BINANCE:XAUUSDT.P',icon:'🟡'}
  ];

  let activeTicker='OANDA:XAUUSD';

  function loadChart(ticker){
    activeTicker=ticker;

    selector.querySelectorAll('button').forEach(button=>{
      const active=button.dataset.ticker===ticker;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    });

    container.innerHTML=
      '<div class="tradingview-widget-container__widget"></div>'+
      '<div class="tv-loading" id="tvLoading">Loading '+ticker+' chart…</div>';

    const config={
      autosize:true,
      symbol:ticker,
      interval:'15',
      timezone:'Asia/Phnom_Penh',
      theme:'dark',
      style:'1',
      locale:'en',
      withdateranges:true,
      allow_symbol_change:true,
      save_image:false,
      details:true,
      hotlist:false,
      calendar:false,

      // Disable automatic Volume indicator.
      disabled_features:[
        'create_volume_indicator_by_default',
        'create_volume_indicator_by_default_once'
      ],

      support_host:'https://www.tradingview.com'
    };

    const script=document.createElement('script');
    script.type='text/javascript';
    script.src='https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async=true;
    script.text=JSON.stringify(config);

    script.onload=()=>{
      const hint=container.querySelector('.tv-loading');
      if(hint)hint.remove();
    };

    script.onerror=()=>{
      const hint=container.querySelector('.tv-loading');
      if(hint){
        hint.textContent=
          'Unable to load TradingView. Check your internet connection or browser content blocking.';
      }
    };

    container.appendChild(script);
  }

  symbols.forEach(symbol=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='tv-symbol-button';
    button.dataset.ticker=symbol.ticker;

    button.innerHTML=
      '<span class="tv-symbol-icon" aria-hidden="true">'+
      symbol.icon+
      '</span><span>'+
      symbol.label+
      '</span>';

    button.addEventListener('click',()=>{
      loadChart(symbol.ticker);
    });

    selector.appendChild(button);
  });

  loadChart(activeTicker);
})();