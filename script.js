// Expense class to model each expense
class Expense {
    constructor(description, amount, category) {
        this.description = description;
        this.amount = parseFloat(amount);
        this.category = category;
    }
}

// ExpenseTracker class to manage expenses
class ExpenseTracker {
    constructor() {
        this.expenses = this.loadExpenses();
        this.updateUI();
    }

    // Add a new expense
    addExpense() {
        const description = document.getElementById('description').value;
        const amount = document.getElementById('amount').value;
        const category = document.getElementById('category').value;

        if (description && amount) {
            const expense = new Expense(description, amount, category);
            this.expenses = [...this.expenses, expense]; // Spread operator to add new expense
            this.saveExpenses();
            this.updateUI();
            this.clearInputs();
        } else {
            alert('Please fill all fields!');
        }
    }

    // Remove an expense
    removeExpense(index) {
        this.expenses = this.expenses.filter((_, i) => i !== index);
        this.saveExpenses();
        this.updateUI();
    }

    // Filter expenses by category
    filterExpenses() {
        const category = document.getElementById('filterCategory').value;
        const filtered = category === 'all' ? this.expenses : this.expenses.filter(exp => exp.category === category);
        this.displayExpenses(filtered);
        this.updateTotal(filtered);
    }

    // Calculate and display total expenses
    updateTotal(expenses = this.expenses) {
        const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
        document.getElementById('totalExpenses').textContent = total.toFixed(2);
    }

    // Display expenses
    displayExpenses(expenses = this.expenses) {
        const list = document.getElementById('expenseList');
        list.innerHTML = '';
        expenses.forEach((exp, index) => {
            const li = document.createElement('li');
            li.innerHTML = `${exp.description} - Ksh.${exp.amount.toFixed(2)} (${exp.category}) <button onclick="tracker.removeExpense(${index})">Delete</button>`;
            list.appendChild(li);
        });
    }

    // Clear input fields
    clearInputs() {
        document.getElementById('description').value = '';
        document.getElementById('amount').value = '';
    }

    // Save to localStorage
    saveExpenses() {
        localStorage.setItem('expenses', JSON.stringify(this.expenses));
    }

    // Load from localStorage
    loadExpenses() {
        const saved = localStorage.getItem('expenses');
        return saved ? JSON.parse(saved) : [];
    }

    // Update with current expenses and total
    updateUI() {
        this.displayExpenses();
        this.updateTotal();
    }
}

// Initialize the tracker
const tracker = new ExpenseTracker();

