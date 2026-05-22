const schedules = [

{
  day:"Monday",
  subject:"Biology",
  teacher:"Mrs. Nina"
},
{
  day:"Monday",
  subject:"PJOK",
  teacher:"Pak Agus"
},
{
  day:"Monday",
  subject:"PABP",
  teacher:"Pak Pit"
},

{
  day:"Tuesday",
  subject:"Informatika",
  teacher:"Pak Kohar"
},
{
  day:"Tuesday",
  subject:"Matematika",
  teacher:"Bu Susanti"
},
{
  day:"Tuesday",
  subject:"PP",
  teacher:"Bu Vera"
},
{
  day:"Tuesday",
  subject:"Koding",
  teacher:"Pak Ahmad"
},
{
  day:"Tuesday",
  subject:"Seni Budaya",
  teacher:"Miss Marini"
},

{
  day:"Wednesday",
  subject:"Matematika",
  teacher:"Bu Susanti"
},
{
  day:"Wednesday",
  subject:"Bahasa Indonesia",
  teacher:"Bu Ratna"
},
{
  day:"Wednesday",
  subject:"Bahasa Inggris",
  teacher:"Sir Arpani"
},
{
  day:"Wednesday",
  subject:"Geografi",
  teacher:"Pak Tri"

},

{
  day:"Thursday",
  subject:"Fisika",
  teacher:"Bu Rahmi"
},
{
  day:"Thursday",
  subject:"Kimia",
  teacher:"Bundo"
},
{
  day:"Thursday",
  subject:"Bahasa Indonesia",
  teacher:"Bu Ratna"
},

{
  day:"Friday",
  subject:"Sejarah",
  teacher:"Bu Eva"
},
{
  day:"Friday",
  subject:"Ekonomi",
  teacher:"Pak Ursi"
},
{
    day:"Friday",
  subject:"Sosiologi",
  teacher:"Bu July"
}
  

];

const tbody =
document.getElementById("scheduleBody");

schedules.forEach(item=>{

  tbody.innerHTML += `
    <tr>
      <td>${item.day}</td>
      <td>${item.subject}</td>
      <td>${item.teacher}</td>
    </tr>
  `;

});