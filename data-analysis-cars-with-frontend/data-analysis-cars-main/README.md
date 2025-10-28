# Data Analysis of Car Manufacturing Company Using Python, SQL, and Power BI

## 📘 Overview

This project presents a **Production and Inventory Analysis** for a fictional **Car Manufacturing Company**.  
The dataset represents typical **ERP system data** for a car manufacturer, covering departments like **Human Resources**, **Product Management**, **Manufacturing**, **Purchasing**, **Inventory**, **Sales**, and **Administration**.

The main focus of this analysis is on the **Manufacturing** and **Inventory** domains.  
Using **Microsoft SQL Server** as the data source, **Python** for preprocessing and analysis, and **Power BI** for visualization, an **interactive dashboard** was built to monitor production efficiency, waste cost, and inventory performance.

---

## 🗂️ Data Source

Data is based on a modified version of Microsoft’s **AdventureWorks** database, restructured to represent a **car manufacturing workflow**.

[AdventureWorks Database Source](https://docs.microsoft.com/en-us/sql/samples/adventureworks-install-configure?view=sql-server-ver15&tabs=ssms)

---

## 🧩 Data Model

A clean and efficient **star schema** was used for this project to ensure fast refresh rates and a clear analytical structure.

### Tables Used in the Model

- **Production Location** – Defines the assembly line locations and their categories.  
- **Production Product** – Details of car models, parts, dimensions, and costs.  
- **Production ProductCategory** – Categories such as Sedans, SUVs, Hatchbacks, and Electric Vehicles.  
- **Production ProductSubcategory** – Subcategories like Engine Components, Interiors, and Body Parts.  
- **Production ProductInventory** – Inventory data of all finished cars and spare parts.  
- **Production ScrapReason** – Reasons for scrap and waste during manufacturing.  
- **Production WorkOrder** – Transactional data for production batches.  
- **Production WorkOrderRouting** – Scheduling data and process flow for each car model.  
- **Sales SalesOrderDetail** – Transactional data for car sales and customer orders.

<img width="1024" alt="DataModel" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-Bicycle-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/DataModel.png">

---

## 🛠️ Built With

- [Python](https://www.python.org/)  
- [Power BI](https://powerbi.microsoft.com/en-us/)  
- [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)

---

## 📊 Analysis

### Main Dashboard Page

The dashboard provides an app-style navigation system with two major analysis areas:
- **Production Overview**
- **Inventory Overview**

Each page presents KPIs, charts, and insights focused on operational efficiency.

<img width="1024" alt="Main Page" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-Bicycle-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Main%20Page.png">

---

### 🚗 Production Overview

The production page highlights manufacturing efficiency across different fiscal years.  
A custom **DAX date table** was created to handle fiscal-year segmentation (October 1 – September 30).

<img width="1024" alt="Production Overview Page" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-car-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Production%20Overview%20Page.png">

#### Key KPIs
- Total Production Units  
- Total Production Cost  
- Waste Cost  
- Scrap Ratio  
- Average Production Time

<img width="1024" alt="Production Overview KPI" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-car-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Production%20Overview%20KPI.png">

---

#### Charts

**Cumulative Production Trend (Multiline Chart)**  
Shows car production trends across fiscal years to identify seasonal fluctuations and process bottlenecks.  
<img width="1024" alt="Cumulative Multiline chart" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-car-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Cumulative_Monthly_totals_by_fiscal_year.jpg">

**Actual Production Cost by Assembly Line (Donut Chart)**  
Displays cost distribution across different assembly line locations—useful for cost optimization and resource planning.  
<img width="1024" alt="Donut Chart" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-car-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Actual%20Cost%20of%20production%20by%20Assembly%20location.jpg">

**Waste Cost by Year (Line Chart)**  
Tracks yearly waste cost trends to assess improvement initiatives.  
<img width="1024" alt="Waste Cost" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-car-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Waste%20cost%20by%20the%20Year.jpg">

---

### 🧠 Category Analysis

This section provides an in-depth breakdown of production and waste across **car categories and parts**.

<img width="1024" alt="Production Category Analysis" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-Bicycle-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Production%20Category%20Analysis.png">

**Pareto Charts**  
Highlight which car parts or models contribute the most to overall production costs.  
<img width="1024" alt="Pareto Charts" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-Bicycle-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Pareto_Charts.jpg">

**Waste Cost Matrix**  
Breaks down cost of waste by reason and product type (Complete Cars vs Components).  
<img width="1024" alt="Waste Cost" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-Bicycle-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Waste_Cost_Matrix.jpg">

**On-Time Production (Bar Chart)**  
Tracks punctuality in manufacturing schedules across car categories.  
<img width="1024" alt="Bar chart" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-Bicycle-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/On_time_production_by_category.jpg">

---

### 🏭 Inventory Overview

This page focuses on the **inventory performance** of finished cars and spare parts.  
Although the dataset assumes a single distribution center, the analysis can easily be extended for multiple warehouses.

<img width="1024" alt="Inventory data overview" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-Bicycle-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Inventory%20data%20overview.png">

#### KPIs
- Total Inventory Quantity  
- Total Inventory Value  
- Average Inventory Turnover Ratio

<img width="1024" alt="Inventory data overview KPI" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-Bicycle-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Inventory%20Overview%20KPI.png">

#### Charts
**Inventory Value by Assembly Line (Area Chart)**  
Shows how much stock and cost each assembly line is holding.  
**Inventory Turnover (Multiline Chart)**  
Compares turnover ratios across fiscal years to monitor stock utilization.  
<img width="1024" alt="Inventory Turnover Multiline chart" src="https://raw.githubusercontent.com/ritik8801/Data-Analysis-of-Bicycle-Manufacturing-Company-Using-Python-SQL-and-PowerBI/main/Dashboard%20Screenshots%20and%20Features/Inventory_tunrover_chart.jpg">

---

## 💡 Insights & Outcomes

- Identified **high-cost assembly lines** responsible for 70% of total production expenses.  
- Highlighted **waste reduction opportunities** worth 12% of total costs.  
- Improved **inventory visibility** and **turnover** through year-over-year comparison.  
- Developed **interactive drill-through dashboards** for product category and production stage analysis.  
- Enabled **fiscal-year-based trend monitoring** for production and waste management.

---

## 🚀 Future Enhancements

- Integrate **real car manufacturing datasets** with IoT sensor data for predictive maintenance.  
- Add **forecasting models** (using Python or Power BI’s AI visuals) to predict production demand.  
- Implement **row-level security** (RLS) for department-level access control.  
- Automate **Power BI data refresh** through SQL stored procedures and scheduled pipelines.

---



# data-analysis-cars
