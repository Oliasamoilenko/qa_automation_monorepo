import {test} from '@playwright/test';
  
test('тестові дані для перевірки логіну', async () => {
const testEmails= ['qa@gmail.com', 'test@gmail.com', 'testgmail.com', 'test@.com', '', ]
console.log('тестові дані для перевірки логіну:', testEmails);
testEmails.push('another@example.com');
console.log('тестові дані після додавання нового email:', testEmails);
let checksPassed=0; // ми вживаємо let, бо змінна буде змінюватися в циклі


});
test('перевірка кількості знайдених рецептів', async () => { 
    const recipeFoundText ='7';
    const recipeFound = Number(recipeFoundText);
    if (recipeFound ===0) {
        console.log('кількість знайдених рецептів === 0', recipeFound);
    }
        else if (recipeFound === 12) {
            console.log('кількість знайдених рецептів === 12', recipeFound);

        }
        else   {
            console.log('кількість знайдених рецептів === 23', recipeFound);
        }
    
    const recipeAuthor = null;
    console.log('recipeAuthor', recipeAuthor ||'Автор невідомий');





})
test('перебір email через continue і break', async () => {
  const testEmails = ['qa@gmail.com', 'test@gmail.com', 'testgmail.com', 'test@.com', '', '', 'another@example.com'];
  let checksPassed = 0;

  for (const email of testEmails) {
    if (email === '') {
      console.log('порожній рядок - пропускаємо перевірку');
      continue;
    }

    console.log(`Імейл для перевірки: ${email}`);

    if (email === 'another@example.com') {
      console.log('знайдено тестовий email, припиняємо перевірку');
      break;
    }

    checksPassed++;
  }

  console.log('Перевірено адрес:', checksPassed);
});

  test('зменшення часу приготування через цикли', async () => {
  let cookingtime = 90;

  while (cookingtime >= 30) {
    console.log('while: час приготування:', cookingtime);
    cookingtime -= 10;
  }
  console.log('while: цикл завершено, час:', cookingtime);

  cookingtime = 90;

  do {
    console.log('do...while: час приготування:', cookingtime);
    cookingtime -= 10;
  } while (cookingtime >= 30);
  console.log('do...while: цикл завершено, час:', cookingtime);

  // Якщо стартове значення менше за 30 (наприклад, 20), while не виконається жодного разу, а do...while виконає тіло один раз.
});  







    




 