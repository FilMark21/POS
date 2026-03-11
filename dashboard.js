<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>

    <!-- CSS -->
    <link rel="stylesheet" href="/POS TRANSACTION MANAGEMENT(02-17-2026)/dashboard/dashboard.css">

    <!-- Chart.js -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>

<!-- SIDEBAR -->
<div class="sidebar">
    <h2>My Dashboard</h2>
    <ul>
        <li class="active" onclick="showContent('dashboard', this)">🏠 Dashboard</li>
        <li onclick="showContent('users', this)">👤 Customer</li>
        <li onclick="showContent('reports', this)">📄 Reports</li>
        <li onclick="showContent('orders', this)">🛒 Orders</li>
        <li onclick="showContent('settings', this)">⚙ Settings</li>
        <li onclick="window.location.href='/choices/login.html'">🚪 Logout</li>
    </ul>
</div>

<!-- MAIN -->
<div class="main">
    <div class="header">
        <h1>Dashboard Overview</h1>
        <span>Welcome, Admin</span>
    </div>

    <div class="content">

        <!-- DASHBOARD -->
        <div id="dashboard" class="tab-content" style="display:block">
            <div class="cards">
                <div class="card">
                    <h3>Total Customers</h3>
                    <p>1,245</p>
                </div>
                <div class="card">
                    <h3>Sales</h3>
                    <p>₱23,500</p>
                </div>
                <div class="card">
                    <h3>Reports</h3>
                    <p>32</p>
                </div>
                <div class="card">
                    <h3>Messages</h3>
                    <p>18</p>
                </div>
            </div>

            <div class="charts-container">
                <div class="chart-wrapper">
                    <h3>Customer Increase</h3>
                    <canvas id="userChart"></canvas>
                </div>
                <div class="chart-wrapper">
                    <h3>Sales Trend</h3>
                    <canvas id="salesChart"></canvas>
                </div>
            </div>
        </div>

        <!-- USERS -->
        <div id="users" class="tab-content">

            <div class="search-bar">
                <input type="text" id="searchInput" placeholder="Search by ID..." onkeyup="searchByID()">
            </div>

            <table id="usersTable">
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone Number</th>
                    <th>Actions</th>
                </tr>
                <tr>
                    <td>1</td>
                    <td>Juan Dela Cruz</td>
                    <td>juan@example.com</td>
                    <td>09123456789</td>
                    <td>
                        <button class="action-btn transaction-btn">See Transaction History</button>
                        <button class="action-btn edit-btn">Edit</button>
                        <button class="action-btn delete-btn">Delete</button>
                    </td>
                </tr>
            </table>

            <!-- TRANSACTION HISTORY -->
            <div id="transactionSection" class="transaction-section" style="display:none;">
                <h3>Transaction History</h3>
                <table id="transactionTable">
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Quantity</th>
                            <th>Date of Order</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>

        </div> <!-- ✅ USERS CLOSED PROPERLY -->

        <!-- REPORTS -->
        <div id="reports" class="tab-content">
            <div class="report-card">
                <h3>Monthly Sales</h3>
                <p>₱120,000</p>
            </div>
            <div class="report-card">
                <h3>User Growth</h3>
                <p>+250 users</p>
            </div>
        </div>

        <!-- ORDERS -->
        <div id="orders" class="tab-content">
            <div class="container">
                <h1>Order History</h1>
                <div id="orderHistory"></div>
            </div>
        </div>

        <!-- SETTINGS -->
        <div id="settings" class="tab-content">
            <div class="settings-form">
                <label>Username</label>
                <input type="text" value="admin">

                <label>Email</label>
                <input type="email" value="admin@example.com">

                <label>Role</label>
                <select>
                    <option>Admin</option>
                    <option>User</option>
                </select>

                <button>Save Changes</button>
            </div>
        </div>

    </div>
</div>

<!-- JS -->
<script src="/POS TRANSACTION MANAGEMENT(02-17-2026)/dashboard/dashboard.js"></script>

</body>
</html>


