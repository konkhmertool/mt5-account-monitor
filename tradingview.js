'use strict';
(function(){
  const container=document.getElementById('tvWidgetContainer');
  const loading=document.getElementById('tvLoading');
  if(!container)return;

  // TradingView's official Advanced Chart widget, including its linked watchlist.
  const config={
    autosize:true,
    symbol:'OANDA:XAUUSD',
    interval:'15',
    timezone:'Asia/Bangkok',
    theme:'dark',
    style:'1',
    locale:'en',
    withdateranges:true,
    allow_symbol_change:true,
    save_image:false,
    details:true,
    hotlist:false,
    calendar:false,
    watchlist:[
      'OANDA:XAUUSD',
      'BINANCE:ETHUSDT',
      'BINANCE:BTCUSDT',
      'BINANCE:BNBUSDT',
      'BINANCE:XRPUSDT',
      'TVC:DXY',
      'TVC:USOIL'
    ],
    support_host:'https://www.tradingview.com'
  };

  const script=document.createElement('script');
  script.type='text/javascript';
  script.src='https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
  script.async=true;
  script.text=JSON.stringify(config);
  script.onload=()=>{if(loading)loading.remove();};
  script.onerror=()=>{if(loading)loading.textContent='Unable to load TradingView. Check your internet connection or browser content blocking.';};
  container.appendChild(script);
})();
