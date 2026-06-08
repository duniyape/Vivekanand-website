// import React, { useState } from 'react';
// import EmployeeDetailView from './EmployeeDetailView';
// import CreateEmployee from './CreateEmployee';

// const EmployeeSystem = () => {
//   // 'view' can be 'directory', 'details', or 'edit'
//   const [currentPage, setCurrentPage] = useState('details');
  
//   // Dummy Initial Data
//   const [employeeData, setEmployeeData] = useState({
//     name: "Rahul Sharma",
//     role: "Senior Teacher",
//     staffId: "VAV-RAH-8821",
//     accountStatus: "Active",
//     gender: "Male",
//     dob: "1992-08-15",
//     phone: "9876543210",
//     email: "rahul.sharma@vav.com",
//     address: "123, Arera Colony",
//     city: "Bhopal",
//     state: "MP",
//     pin: "462001",
//     department: "Mathematics",
//     joined: "2024-01-01",
//     qualification: "M.Sc, B.Ed",
//     subject: "Calculus",
//     empType: "Permanent",
//     govId: "123456789012",
//     username: "rahul.sharma",
//     rolePermission: "Teacher"
//   });

//   // Function to handle the "Update" button click
//   const handleUpdateClick = () => {
//     setCurrentPage('edit');
//   };

//   // Function to handle the "Save" button click inside CreateEmployee
//   const handleSave = (updatedInfo) => {
//     // Map the CreateEmployee fields back to your View fields
//     const formattedData = {
//       ...updatedInfo,
//       name: updatedInfo.fullName,
//       role: updatedInfo.designation,
//       joined: updatedInfo.joiningDate,
//       phone: updatedInfo.mobile
//     };
//     setEmployeeData(formattedData);
//     setCurrentPage('details'); // Redirect back to View after saving
//   };

//   return (
//     <div className="app-container">
//       {currentPage === 'details' && (
//         <EmployeeDetailView 
//           employee={employeeData} 
//           onEditClick={handleUpdateClick} 
//           onBack={() => console.log("Back to list")}
//         />
//       )}

//       {currentPage === 'edit' && (
//         <CreateEmployee 
//           editData={employeeData} 
//           onBack={() => setCurrentPage('details')} 
//           onSave={handleSave} 
//         />
//       )}
//     </div>
//   );
// };

// export default EmployeeSystem;