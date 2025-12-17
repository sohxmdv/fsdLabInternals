function studentDetails(usn, subjectCode, subjectName, cie, see) {

    // Private variables (cannot be accessed directly)
    let cieMarks = cie;
    let seeMarks = see;

    // Function to calculate total marks (closure)
    function getTotalMarks() {
        return cieMarks + seeMarks;
    }

    // Function to display student details
    function displayDetails() {
        console.log("USN:", usn);
        console.log("Subject Code:", subjectCode);
        console.log("Subject Name:", subjectName);
        console.log("Total Marks:", getTotalMarks());
    }

    // Return only required methods
    return {
        displayDetails
    };
}

// Create student object
let student1 = studentDetails(
    "1MS21CS001",
    "CS501",
    "Full Stack Development",
    40,
    55
);

// Display details
student1.displayDetails();
