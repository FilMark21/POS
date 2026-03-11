* { box-sizing: border-box;
   font-family: Arial, sans-serif; }

body {
  margin: 0;
  background: #111;
  color: #333;
}

.pos {
  background: #f4f4f4;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: #eaeaea;
  padding: 10px;
  display: flex;
  justify-content: space-between;
}

.main {
  display: flex;
  flex: 1;
  padding: 10px;
}

.items {
  flex: 3;
  background: white;
  padding: 10px;
  margin-right: 10px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: center;
}

.calculator {
  flex: 1;
  background: white;
  padding: 10px;
}

.calculator input {
  width: 100%;
  height: 40px;
  font-size: 18px;
  text-align: right;
  margin-bottom: 10px;
}

.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}

.keys button {
  padding: 14px;
  font-size: 16px;
}

.zero {
  grid-column: span 2;
}

.totals-display {
  display: flex;
  gap: 10px;
  padding: 10px;
  background: #ddd;
}

.total-box {
  flex: 1;
}

.total-box input {
  width: 100%;
  height: 40px;
  font-size: 18px;
  text-align: right;
}

.total input {
  font-size: 22px;
  font-weight: bold;
}

.products {
  display: flex;
  gap: 10px;
  padding: 10px;
  background: #ccc;

}

.products button {
  flex: 1;
  padding: 20px;
  font-size: 16px;
  border-radius: 10px;
}


.shirt-field {
  display: none;
  margin-bottom: 0; /* Remove extra space */
}

.details {
  padding: 10px;
  background: white;
  max-height: 300px; /* Adjust as needed */
  overflow-y: auto; /* Allows scrolling if content is long */
}

.option-buttons {
  display: grid;
  display: grid;
  grid-template-columns: repeat(6,1fr);
  grid-template-rows: repeat(6,auto);
  gap: 8px;

}

.option-buttons button {
  padding: 20px;
  font-size: 15px;
  border: 2px solid #ccc;
  background: white;
  cursor: pointer;
}



.submit {
  padding: 10px;
  display: flex;
  justify-content:end;
  margin-bottom: 10px;
  margin-right: 500px;
}

.submit button {
  padding: 15px 15px;
  font-size: 15px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}

.submit button:hover {
  background: #218838;
}


.back {
  padding: 10px;
  display: flex;
  justify-content:left;
  margin-top: -75px;
  

}

.back button {
  padding: 15px 15px;
  font-size: 15px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  justify-content:end;
}

.back button:hover {
  background: #218838;
}



.products {
  display: flex;
  gap: 10px;
}

.products button.active {
  background: #1e90ff;
  color: white;
}

#corporateitem .option-buttons {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
}




.shirt-field {
  display: none;
  margin-bottom: 20px;
}
