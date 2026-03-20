const students = [
  { name: "Salmaan Ahme", marks: "38%", class: "3rd", address: "India" },
  { name: "Riya Sharma", marks: "85%", class: "10th", address: "Delhi" },
  { name: "Rohan Patel", marks: "70%", class: "12th", address: "Mumbai" },
  { name: "Priya Singh", marks: "95%", class: "8th", address: "Bangalore" },
  { name: "Ankit Gupta", marks: "60%", class: "9th", address: "Kolkata" },
  { name: "Neha Verma", marks: "80%", class: "11th", address: "Chennai" },
  { name: "Manoj Kumar", marks: "75%", class: "10th", address: "Hyderabad" },
  { name: "Pooja Mishra", marks: "88%", class: "12th", address: "Pune" },
  { name: "Rajnesh Singhania", marks: "92%", class: "9th", address: "Jaipur" },
  { name: "Sunita Jain", marks: "78%", class: "11th", address: "Ahmedabad" },
  { name: "Jannifer Smith", marks: "87%", class: "10th Grade", address: "USA" },
  { name: "Michael Janson", marks: "75%", class: "9th Grade", address: "USA" },
  { name: "Palak Tomer", marks: "97%", class: "12th Grade", address: "USA" },
  { name: "Manshu Kumar", marks: "87%", class: "12th Grade", address: "UP" },
];

const content = document.getElementById("content");
const input = document.getElementById("input");
const btn = document.getElementById("btn2");

function displayData(data) {
  content.innerHTML = data
    .map(
      (item) => `
    <div class="card">
      <p>Name: ${item.name}</p>
      <p>Marks: ${item.marks}</p>
      <p>Class: ${item.class}</p>
      <p>address: ${item.address}</p>
    </div>
  `,
    )
    .join("");
}

function searchData() {
  const value = input.value.toLowerCase().trim();

  if (value === "") {
    displayData(students);
    return;
  }

  const filtered = students.filter((item) =>
    item.name.toLowerCase().includes(value),
  );

  displayData(filtered);
}

input.addEventListener("input", searchData);

btn.addEventListener("click", searchData);
