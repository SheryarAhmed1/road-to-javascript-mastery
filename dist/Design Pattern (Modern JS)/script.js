const product = (function () {
  const totalProducts = 9;

  function productPrice() {
    const price = 50;
    console.log(price * totalProducts);
  }

  function productCategory() {
    const category = 'Tech';
    console.log(category);
  }

  return {
    pricing: productPrice,
    category: productCategory,
  }
})();

//Revealing Module Pattern
product.pricing();
product.category();

// Task 1: Private Counter Module

const SecretCounter = (function () {
  let count = 0;

  function addOne() {
    count++;
  }

  function showCount() {
    return count;
  }
  return {
    addOne,
    showCount
  }
})();
SecretCounter.addOne();
SecretCounter.addOne();
SecretCounter.addOne();
console.log(SecretCounter.showCount()); // 2
// console.log(SecretCounter.count);        // undefined (kyunki count private hai)


// Task 2: Note Keeper Module
const NotesApp = (function () {
  let notes = [];

  function addNote(text) {
    if (typeof text === 'string' && text.trim().length > 0) {
      notes.push(text.trim());
      return true;
    }
    return false;
  }

  function getNotes() {
    return [...notes];
  }

  return {
    addNote,
    getNotes,
  };
})();

NotesApp.addNote("Learn Module Pattern");
NotesApp.addNote("Last topic of JS for me");
console.log(NotesApp.getNotes());


// Task 3: Password Checker Module (AuthLock)
const AuthLock = (function () {
  let secretCode = 'js123';

  function checkCode(input) {
    if (input === secretCode) {
      return true;
    }
    return false;
  }
  return {
    checkCode,
  }
})();

console.log(AuthLock.checkCode('wrong'));
console.log(AuthLock.checkCode('js123'));
console.log(AuthLock.secretCode);

// Task: 4 (Final) : Expense Tracker Module
const ExpenseTracker = (function () {
  let totalExpense = 0;

  function addExpense(amount) {
    if (typeof amount === 'number' && amount > 0) {
      totalExpense += amount;
      return true;
    }
    return false;
  }

  function resetExpense() {
    totalExpense = 0;
    return 'Expense Reset';
  }

  function getTotal() {
    return totalExpense;
  }

  return {
    addExpense,
    resetExpense,
    getTotal,
  }
})();
console.log(ExpenseTracker.addExpense(12));
console.log(ExpenseTracker.addExpense(12));
console.log(ExpenseTracker.getTotal());


// Revealing module pattern 

// Task 1: Revealing Task Manager
const TaskBoard = (function () {
  let tasks = [];

  function createTask(title) {
    if (typeof title === 'string' && title.trim().length > 0) {
      tasks.push(title.trim())
      return true;
    }
    return false;
  }

  function readTasks() {
    return [...tasks];
  }

  return {
    create: createTask,
    read: readTasks,
  }
})();

console.log(TaskBoard.create('Javascript'));
console.log(TaskBoard.create('Working'));
console.log(TaskBoard.read());

// Task 2: Public Alias + Private Helper (Revealing Module Pattern)
const ScoreKeeper = (function () {
  let score = 0;

  function isValidPoints(pts) {
    return typeof pts === "number" && pts > 0;
  }

  function increaseScore(pts) {
    if (!isValidPoints(pts)) {
      return false;
    }
    score += pts;
    return true;
  }

  function currentScore() {
    return score;
  }

  return {
    addPoints: increaseScore,
    getScore: currentScore,
  };
})();

console.log(ScoreKeeper.addPoints(10));     // true
console.log(ScoreKeeper.addPoints(5));      // true
console.log(ScoreKeeper.addPoints(-3));     // false (invalid)
console.log(ScoreKeeper.getScore());        // 15
console.log(ScoreKeeper.isValidPoints);     // undefined (private helper)
console.log(ScoreKeeper.increaseScore);     // undefined (reveal nahi kiya)
console.log(ScoreKeeper.score);             // undefined (private state)