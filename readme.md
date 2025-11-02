অসাধারণ 💪
তুমি এখন পর্যন্ত তিনটা দারুন প্র‍্যাকটিক্যাল প্রজেক্ট-লেভেলের সমস্যা সমাধান করেছো —
(Top Electronics, Low Stock Alert, Average Price for Books)।

এখন আমি তোমার জন্য আপডেটেড **README.md** দিচ্ছি,
যাতে এই তিনটা প্রোবলেম একসাথে সুন্দরভাবে সাজানো আছে 👇

---

## 📘 **README.md**

````markdown
# 🧠 JavaScript Data Manipulation Practice

This project contains solutions to multiple JavaScript problems using real-world-style API data.  
It focuses on mastering important array methods like `filter()`, `sort()`, `slice()`, `map()`, and `reduce()`.

---

## 🧩 Dataset

All problems use the same dataset named **`rawApiData`**, containing products with:
- `id`
- `productName`
- `category`
- `price`
- `rating`
- `stock`

---

## ✅ Problems Solved

### 🧮 Problem 1: Top Electronics
**Goal:**  
Find the **top 3 Electronics products** based on the highest rating.

**Steps Used:**  
- `filter()` → select only Electronics  
- `sort()` → sort by rating (descending)  
- `slice()` → take top 3  
- `map()` → show only names  

**Code Snippet:**
```js
const topElectronics = rawApiData
  .filter(item => item.category === "Electronics")
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3)
  .map(item => ({ name: item.productName }));

console.log(topElectronics);
````

**Output Example:**

```js
[
  { name: "Quantum Laptop" },
  { name: "Smart Watch" },
  { name: "Noise-Cancelling Headphones" }
]
```

---

### ⚠️ Problem 2: Low Stock Alert

**Goal:**
Find all products where **stock ≤ 20**,
so we can identify which items are running low.

**Steps Used:**

* `filter()` → select only products with stock ≤ 20

**Code Snippet:**

```js
const lowStock = rawApiData.filter(item => item.stock <= 20);

console.log(lowStock);
```

**Output Example:**

```js
[
  { id: "p-001", productName: "Quantum Laptop", stock: 15, ... },
  { id: "p-004", productName: "4K Drone", stock: 20, ... }
]
```

---

### 💰 Problem 3: Average Price by Category (Step 1)

**Goal:**
Find the **total price of all Books**
as the first step toward calculating average price per category.

**Steps Used:**

* `filter()` → select only Books
* `reduce()` → add up all book prices

**Code Snippet:**

```js
const Books = rawApiData
  .filter(item => item.category === 'Books')
  .reduce((a, b) => a + b.price, 0);

console.log(Books);
```

**Output Example:**

```js
175
```

---

## 🧠 Concepts Practiced

| Concept    | Description                               |
| ---------- | ----------------------------------------- |
| `filter()` | Selecting specific items from the dataset |
| `sort()`   | Sorting items by any property             |
| `slice()`  | Getting limited results                   |
| `map()`    | Transforming data into new structure      |
| `reduce()` | Accumulating values into a single output  |

---

## 🧩 Next Challenges

* Calculate **average price** per category
* Find **best-rated product** in each category
* Generate a **stock summary** per category
* Combine all summaries into one dashboard object

---

## 👨‍💻 Author

**Md Torikul**
Learning & practicing JavaScript array methods to analyze and process real-world data.

```

