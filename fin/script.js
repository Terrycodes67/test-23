// Handle search functionality
function searchCollege() {
  const searchInput = document.getElementById("searchInput");
  const query = searchInput.value.trim();

  if (query) {
    // In a real application, this would search through a database
    // For now, we'll just redirect to a sample college page
    window.location.href = `college.html?search=${encodeURIComponent(query)}`;
  }
}

// Handle sign in

// Handle sign up
function handleSignUp(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  // In a real application, this would create a new user in the backend
  console.log("Sign up attempt:", { email, password });
  alert("Sign up functionality would be implemented here");
}

// Handle review submission
function handleReviewSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const review = form.querySelector("textarea").value;
  const photos = form.querySelector("#photoUpload").files;

  // In a real application, this would submit to a backend
  console.log("Review submitted:", { review, photoCount: photos.length });
  alert("Review submitted successfully!");
  form.reset();
}

// Load college data
function loadCollegeData() {
  // This would normally fetch data from a backend
  const urlParams = new URLSearchParams(window.location.search);
  const collegeId = urlParams.get("id");

  if (collegeId && document.getElementById("collegeName")) {
    // Sample data - in a real app, this would come from a backend
    const collegeData = {
      "anna-university": {
        name: "Anna University",
        location: "Guindy, Chennai, Tamil Nadu",
        rating: "4.5",
        reviews: "426",
        url: "https://www.annauniv.edu/images/main-slider/slide1.jpeg",
        dorms: [
          { name: "Hostel Block A", rating: "4.2", reviews: "52" },
          { name: "Hostel Block B", rating: "4.0", reviews: "38" },
          { name: "Hostel Block C", rating: "4.0", reviews: "38" },
          { name: "Hostel Block D", rating: "4.0", reviews: "38" },
        ],
      },
      VIT: {
        name: "VIT University",
        location: "Kelambakkam, Chennai, Tamil Nadu",
        rating: "5.0",
        reviews: "340",
        url: "https://chennai.vit.ac.in/wp-content/uploads/2020/03/campus-banner.jpg",
        dorms: [
          {
            name: "Sai Nila Stay",
            rating: "4.2",
            reviews: "46",
            img: "https://lh5.googleusercontent.com/p/AF1QipP0UiqrXTn3sHYqxl5GuBkt9ljQJdw00cOw9ykf=w408-h306-k-no",
          },
          {
            name: "Sri Sai Ram PG for Men",
            rating: "4.4",
            reviews: "108",
            img: "https://lh5.googleusercontent.com/p/AF1QipNTBtqnHMCWZ5sYB8cy_gCRA5ZMRE5bLTAawhgC=w408-h544-k-no",
          },
          {
            name: "Sri Sai Kruba Ladies Hostel",
            rating: "4.3",
            reviews: "61",
            img: "https://lh5.googleusercontent.com/p/AF1QipNDg_NRqNrwPJ4XMLnXSChQL6Efd0NKUmNgPTEP=w408-h544-k-no",
          },
          {
            name: "Shri Vinayaka PG",
            rating: "3.3",
            reviews: "88",
            img: "https://lh5.googleusercontent.com/p/AF1QipOj97IgxvbzorFenriNR-TqE6I_iLInwACz_N32=w408-h306-k-no",
          },
        ],
      },
      "loyola-college": {
        name: "Loyola College",
        location: "Nugambakkam, Chennai, Tamil Nadu",
        rating: "4.3",
        reviews: "340",
        url: "https://abped-college-dashboard.s3.us-east-2.amazonaws.com/tted/college-backend/college/5a34a086-0095-4819-b457-3509b063ff86.jpg",
        dorms: [
          { name: "Hostel Block A", rating: "4.2", reviews: "52" },
          { name: "Hostel Block B", rating: "4.0", reviews: "38" },
          { name: "Hostel Block C", rating: "4.0", reviews: "38" },
          { name: "Hostel Block D", rating: "4.0", reviews: "38" },
        ],
        link: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.0407859324396!2d80.15085337494118!3d12.840640987462793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5259af8e491f67:0x944b42131b757d2d!2sVellore%20Institute%20of%20Technology%20-%20Chennai!5e0!3m2!1sen!2sin!4v1731846604007!5m2!1sen!2sin",
      },
      "iit-madras": {
        name: "IIT Madras, College",
        location: "Madhya Kailash, Chennai, Tamil Nadu",
        rating: "4.5",
        reviews: "340",
        url: "https://bsmedia.business-standard.com/_media/bs/img/article/2022-06/06/full/1654534943-6009.jpg?im=FeatureCrop,size=(826,465)",
        dorms: [
          {
            name: "Hostel Block A",
            rating: "4.2",
            reviews: "52",
            img: "https://lh5.googleusercontent.com/p/AF1QipP0UiqrXTn3sHYqxl5GuBkt9ljQJdw00cOw9ykf=w408-h306-k-no",
          },
          { name: "Hostel Block B", rating: "4.0", reviews: "38" },
          { name: "Hostel Block C", rating: "4.0", reviews: "38" },
          { name: "Hostel Block D", rating: "4.0", reviews: "38" },
        ],
      },

      // Add more colleges as needed
    };

    const college = collegeData[collegeId];
    if (college) {
      document.getElementById("collegeName").textContent = college.name;
      document.getElementById("collegeLocation").textContent = college.location;
      document.getElementById(
        "collegeRating"
      ).textContent = `Rating: ${college.rating} (${college.reviews} reviews)`;
      document.querySelector(
        ".college-header"
      ).style.backgroundImage = `url('${college.url}')`;

      // Load dorms
      const dormsGrid = document.getElementById("dormsGrid");
      if (dormsGrid) {
        dormsGrid.innerHTML = college.dorms
          .map(
            (dorm) => `
              <div class="college-card" onclick="viewDorm('${dorm.name}', '${dorm.rating}', '${dorm.reviews}', '${dorm.img}')">
                <div class="college-image">
                  <img src="${dorm.img}" alt="${dorm.name}">
                </div>
                <div class="college-info">
                  <h3>${dorm.name}</h3>
                  <p>${dorm.rating} ⭐ (${dorm.reviews} reviews)</p>
                </div>
              </div>
            `
          )
          .join("");
      }
    }
  }
}

// Redirect to dorm details page
// Redirect to dorm details page
function viewDorm(name, rating, reviews, img) {
  const params = new URLSearchParams({
    name: encodeURIComponent(name), // Encode the dorm name
    rating: rating,
    reviews: reviews,
    img: encodeURIComponent(img), // Encode the image URL
  });
  window.location.href = `dorm.html?${params.toString()}`;
}
// Load dorm data
function loadDormData() {
  const urlParams = new URLSearchParams(window.location.search);
  const dormName = decodeURIComponent(urlParams.get("name")); // Decode the dorm name
  const dormRating = urlParams.get("rating");
  const dormReviews = urlParams.get("reviews");
  const dormImage = decodeURIComponent(urlParams.get("img")); // Decode the image URL

  if (dormName && document.getElementById("dormName")) {
    document.getElementById("dormName").textContent = dormName; // Display the exact dorm name
    document.getElementById(
      "dormRating"
    ).textContent = `Rating: ${dormRating} (${dormReviews} reviews)`;
    document.getElementById("dormImage").src = dormImage;
  }
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  loadDormData();
});

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  loadCollegeData();
});
