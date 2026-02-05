console.log('#55. JavaScript homework example file');

function asyncOperationDemo(callback) {
  console.log('Перший виклик');

    const finish = (operation) => {
    try {
      callback(operation);
    } catch (err) {
      console.error(`Помилка у callback для "${operation}":`, err);
    }
  };

  process.nextTick(() => {
    console.log('Виконано nextTick');
    finish('nextTick');
  });

  setImmediate(() => {
    console.log('Виконано setImmediate');
    finish('setImmediate');
  });

  setTimeout(() => {
    console.log('Виконано setTimeout');
    finish('setTimeout');
  }, 0); 

  console.log('Останній виклик');
}

asyncOperationDemo(operation => {
  console.log(`Завершено виконання: ${operation}`);
});

module.exports = { asyncOperationDemo };
