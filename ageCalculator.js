import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
function displayCalculation() {
  const day = Number(document.querySelector('.day').value);
  const month = Number(document.querySelector('.month').value);
  const year = Number(document.querySelector('.year').value);
  const today = dayjs();
  let birth = dayjs(`${year}-${month}-${day}`,'YYYY-MM-D')
  
  let years = today.diff(birth,"year")
  birth = birth.add(years,"year")

  let months = today.diff(birth, "month")
  birth = birth.add(months,"month")

  let days = today.diff(birth,"day")

  document.querySelector('.js-years').innerHTML = years;
  document.querySelector('.js-months').innerHTML = months;
  document.querySelector('.js-day').innerHTML = days;
}
document.querySelector('.calculate-btn').addEventListener('click', () => {
  displayCalculation();  
});
