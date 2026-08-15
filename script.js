// nav toggle (mobile)
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(toggle && nav){
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // scroll reveal
  const items = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:0.12});
    items.forEach(el=>io.observe(el));
  } else {
    items.forEach(el=>el.classList.add('in'));
  }
});

// ---------- Finance calculator (finance.html) ----------
function initCalculator(){
  const price = document.getElementById('calc-price');
  const down = document.getElementById('calc-down');
  const rate = document.getElementById('calc-rate');
  const months = document.getElementById('calc-months');
  const balloon = document.getElementById('calc-balloon');

  const priceOut = document.getElementById('calc-price-out');
  const downOut = document.getElementById('calc-down-out');
  const rateOut = document.getElementById('calc-rate-out');
  const monthsOut = document.getElementById('calc-months-out');
  const balloonOut = document.getElementById('calc-balloon-out');

  const resMonthly = document.getElementById('res-monthly');
  const resTotalInterest = document.getElementById('res-total-interest');
  const resTotal = document.getElementById('res-total');

  if(!price) return;

  function fmt(n){ return Math.round(n).toLocaleString('ko-KR'); }

  function calc(){
    const P = Number(price.value) * 10000; // 만원 -> 원
    const downAmt = P * (Number(down.value)/100);
    const balloonAmt = P * (Number(balloon.value)/100);
    const principal = P - downAmt - balloonAmt;
    const n = Number(months.value);
    const r = Number(rate.value)/100/12;

    let monthly;
    if(r === 0){
      monthly = principal / n;
    } else {
      monthly = principal * r * Math.pow(1+r, n) / (Math.pow(1+r, n) - 1);
    }
    const totalPay = monthly * n + balloonAmt + downAmt;
    const totalInterest = totalPay - P;

    priceOut.textContent = Number(price.value).toLocaleString('ko-KR') + '만원';
    downOut.textContent = down.value + '%';
    rateOut.textContent = rate.value + '%';
    monthsOut.textContent = months.value + '개월';
    balloonOut.textContent = balloon.value + '%';

    resMonthly.textContent = fmt(monthly) + '원';
    resTotalInterest.textContent = fmt(Math.max(totalInterest,0)) + '원';
    resTotal.textContent = fmt(totalPay) + '원';
  }

  [price, down, rate, months, balloon].forEach(el => el.addEventListener('input', calc));
  calc();
}

// ---------- MOU search (mou.html) ----------
const MOU_LIST = [
  "삼성전자", "SK하이닉스", "현대자동차", "LG전자", "네이버",
  "카카오", "포스코", "한화", "GS건설", "대한항공"
]; // 예시 placeholder — 실제 제휴사 명단으로 교체 필요

function initMouSearch(){
  const input = document.getElementById('mou-input');
  const btn = document.getElementById('mou-btn');
  const result = document.getElementById('mou-result');
  if(!input) return;

  function search(){
    const q = input.value.trim();
    if(!q){ return; }
    const hit = MOU_LIST.some(name => name.includes(q) || q.includes(name));
    result.classList.add('show');
    if(hit){
      result.innerHTML = '<b>"' + q + '"</b>은(는) 제휴 확인이 필요한 회사명입니다. 정확한 제휴 여부와 임직원 할인율은 카카오톡 또는 전화로 바로 확인해드립니다.';
    } else {
      result.innerHTML = '제휴사 데이터베이스 구축 중입니다. <b>"' + q + '"</b> 재직 여부를 알려주시면 카카오톡으로 5분 내 확인해드립니다.';
    }
  }
  btn.addEventListener('click', search);
  input.addEventListener('keydown', (e)=>{ if(e.key==='Enter') search(); });
}

document.addEventListener('DOMContentLoaded', () => {
  initCalculator();
  initMouSearch();
});
