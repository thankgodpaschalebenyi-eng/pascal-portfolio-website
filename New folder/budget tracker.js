/*
const transactions = [
    {
        id: Date.now(),
        description: 'Monthly Salary',
        amount: 3500,
        type: "income",
    },
    {
        id: Date.now(),
        description: "freelance Writing",
        amount: -500,
        type: "expense"
    }
];

class BudgetTracker {
    constructor() {
        this.transactions = this.loadTransactions();
        this.form = document.getElementById("transactionForm");
        this.transactionsList = document.getElementById("transactionList");
        this.balanceElement = document.getElementById("balance");

        this.initEventListeners();
        this.renderTransactions();
        this.updateBalance();
    }

    loadTransactions() {
        console.log(transactions);

        return transactions;
    }

    initEventListeners() {}

    renderTransactions() {}

    deleteTransaction(id) {}

    updateBalance() {}
}

try {
    const budgetTracker = new BudgetTracker();
    const budgetTracker2 = new BudgetTracker();

    console.log('constructed ok');

} catch (e) {
    console.error('ERROR:', e.name + ': ' + e.message);
}*/



const transactions = [
    {
        id: Date.now(),
        description: "Monthly Salary",
        amount: 3500,
        category: "Salary",
        type: "income",
        date: new Date().toISOString()
    },
    {
        id: Date.now() + 1,
        description: "Freelance Writing",
        amount: 500,
        category: "Freelance",
        type: "expense",
        date: new Date().toISOString()
    }
];


class BudgetTracker {

    constructor() {

        this.transactions = this.loadTransactions();

        this.form = document.getElementById("transactionForm");

        this.transactionsList =
            document.getElementById("transactionList");

        this.balanceElement =
            document.getElementById("balance");

        this.descriptionInput =
            document.getElementById("description");

        this.amountInput =
            document.getElementById("amount");

        this.categoryInput =
            document.getElementById("category");

        this.typeInput =
            document.getElementById("type");

        this.filterCategory =
            document.getElementById("filterCategory");

        this.sortTransactions =
            document.getElementById("sortTransactions");


        this.initEventListeners();

        this.renderTransactions();

        this.updateBalance();
    }


    loadTransactions() {

        const savedTransactions =
            localStorage.getItem("budgetTransactions");

        if (savedTransactions) {

            return JSON.parse(savedTransactions);

        }

        localStorage.setItem(
            "budgetTransactions",
            JSON.stringify(transactions)
        );

        return transactions;
    }


    saveTransactions() {

        localStorage.setItem(
            "budgetTransactions",
            JSON.stringify(this.transactions)
        );
    }


    initEventListeners() {

        this.form.addEventListener("submit", (event) => {

            event.preventDefault();

            this.addTransaction();
        });


        this.filterCategory.addEventListener("change", () => {

            this.renderTransactions();
        });


        this.sortTransactions.addEventListener("change", () => {

            this.renderTransactions();
        });
    }


    addTransaction() {

        const description =
            this.descriptionInput.value.trim();

        const amount =
            Number(this.amountInput.value);

        const category =
            this.categoryInput.value;

        const type =
            this.typeInput.value;


        if (!description) {

            alert("Please enter a transaction description.");

            return;
        }


        if (!amount || amount <= 0) {

            alert("Please enter a valid amount.");

            return;
        }


        if (!category) {

            alert("Please select a category.");

            return;
        }


        if (!type) {

            alert("Please select a transaction type.");

            return;
        }


        const newTransaction = {

            id: Date.now(),

            description: description,

            amount: amount,

            category: category,

            type: type,

            date: new Date().toISOString()
        };


        this.transactions.push(newTransaction);


        this.saveTransactions();

        this.renderTransactions();

        this.updateBalance();


        this.form.reset();
    }


    renderTransactions() {

        let transactionsToDisplay =
            [...this.transactions];


        const selectedCategory =
            this.filterCategory.value;


        if (selectedCategory !== "all") {

            transactionsToDisplay =
                transactionsToDisplay.filter(
                    (transaction) =>
                        transaction.category === selectedCategory
                );
        }


        const sortType =
            this.sortTransactions.value;


        if (sortType === "date-desc") {

            transactionsToDisplay.sort(
                (a, b) =>
                    new Date(b.date) - new Date(a.date)
            );

        } else if (sortType === "date-asc") {

            transactionsToDisplay.sort(
                (a, b) =>
                    new Date(a.date) - new Date(b.date)
            );

        } else if (sortType === "amount-desc") {

            transactionsToDisplay.sort(
                (a, b) =>
                    b.amount - a.amount
            );

        } else if (sortType === "amount-asc") {

            transactionsToDisplay.sort(
                (a, b) =>
                    a.amount - b.amount
            );
        }


        this.transactionsList.innerHTML = "";


        if (transactionsToDisplay.length === 0) {

            this.transactionsList.innerHTML =
                "<p>No transactions found.</p>";

            return;
        }


        transactionsToDisplay.forEach(
            (transaction) => {

                const transactionElement =
                    document.createElement("div");


                transactionElement.className =
                    `transaction ${transaction.type}`;


                const sign =
                    transaction.type === "income"
                        ? "+"
                        : "-";

transactionElement.innerHTML = `
    <div class="transaction-info">

        <strong>
            ${transaction.description}
        </strong>

        <span class="transaction-category">
            ${transaction.category}
        </span>

        <small>
            ${new Date(transaction.date).toLocaleDateString()}
        </small>

    </div>

    <div class="transaction-amount-container">

        <span class="${
            transaction.type === "income"
                ? "income-amount"
                : "expense-amount"
        }">

            ${sign}$${transaction.amount.toFixed(2)}

        </span>

        <button
            class="delete-btn"
            data-id="${transaction.id}"
        >
            Delete
        </button>

    </div>
`;
                


                const deleteButton =
                    transactionElement.querySelector(
                        ".delete-btn"
                    );


                deleteButton.addEventListener(
                    "click",
                    () => {

                        this.deleteTransaction(
                            transaction.id
                        );
                    }
                );


                this.transactionsList.appendChild(
                    transactionElement
                );
            }
        );
    }


    deleteTransaction(id) {

        this.transactions =
            this.transactions.filter(
                (transaction) =>
                    transaction.id !== id
            );


        this.saveTransactions();

        this.renderTransactions();

        this.updateBalance();
    }


    updateBalance() {

        let balance = 0;


        this.transactions.forEach(
            (transaction) => {

                if (transaction.type === "income") {

                    balance += transaction.amount;

                } else {

                    balance -= transaction.amount;
                }
            }
        );


        this.balanceElement.textContent =
            `Balance: $${balance.toFixed(2)}`;
    }

}


const budgetTracker =
    new BudgetTracker();

console.log("Budget Tracker constructed successfully");