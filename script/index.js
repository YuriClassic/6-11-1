import { el, setChildren } from "redom";
import IMask from 'imask';

//! Создаем .card
const createCard = () => {
  const titleCard = el('p', { className: 'secure' }, 'Secure Checkout');

  //! Создание визуала кредитной карты
  const creditCardWrapper = el('.credit-card'); //! Создаем контейнер кредитной карты
  const cardNumber = el('span', { className: 'card__number' }
      , 'xxxx xxxx xxxx xxxx'); //! Вывод номера карты
  const containerPersonalData = el('.card__personal'); //! Создаем контейнер персональных данных
  const cardName = el('span', { className: 'card__name' }, 'John Doe'); //! Вывод имени владельца карты
  const cardDate = el('span', { className: 'card__date' }, '04/24'); //! Вывод даты окончания карты
  setChildren(containerPersonalData, [cardName, cardDate]);
  setChildren(creditCardWrapper, [cardNumber, containerPersonalData]);

  //! Создание формы для ввода данных карты
  const form = el('form', { className: 'form', id: 'form', action: '#' }); //! Создание самой формы

  const cardHolderWrapper = el('.form__input-wrap .form__input-wrap_holder'); //! Создание контейнера для ввода владельца карты
  const labelHolder = el('label',
      { className: 'form__label form__holder-label' }, 'Card Holder');

  const inputHolder = el('input', { className: 'input input__holder',
    type: 'text',
    oninput({ target }) {
      cardName.innerHTML = target.value;
    } });
  setChildren(cardHolderWrapper, [labelHolder, inputHolder]);

  const cardNumberWrapper = el('.form__input-wrap .form__input-wrap_number'); //! Создание контейнера для ввода номера карты
  const labelNumber = el('label',
      { className: 'form__label form__number-label' }, 'Card Number');

  const inputNumber = el('input', { className: 'input input__number',
    id: 'cardNumber', type: 'text',
    oninput({ target }) {
      cardNumber.innerHTML = target.value;
      const maskOptions = {
        mask: '0000 0000 0000 0000',
      };
      IMask(inputNumber, maskOptions);
    } });
  setChildren(cardNumberWrapper, [labelNumber, inputNumber]);

  const cardDateWrapper = el('.form__input-wrap .form__input-wrap_date'); //! Создание контейнера для ввода срока карты
  const labelDate = el('label', { className: 'form__label form__date-label' },
      'Card Expiry');
  const inputDate = el('input', { className: 'input input__date', type: 'text',
    oninput({ target }) {
      cardDate.innerHTML = target.value;
      const maskOptions = {
        mask: '00/00',
      };
      IMask(inputDate, maskOptions);
    } });
  setChildren(cardDateWrapper, [labelDate, inputDate]);

  const cardCvvWrapper = el('.form__input-wrap .form__input-wrap_cvv'); //! Создание контейнера для ввода cvv карты
  const labelCvv = el('label', { className: 'form__label form__cvv-label' },
      'CVV');
  const inputCvv = el('input', { className: 'input input__cvv', type: 'text',
    oninput() {
      const maskOptions = {
        mask: '000',
      };
      IMask(inputCvv, maskOptions);
    } });
  setChildren(cardCvvWrapper, [labelCvv, inputCvv]);

  const formButton = el('button', { className: 'form__button' }, 'CHECK OUT');

  setChildren(form, [
    cardHolderWrapper,
    cardNumberWrapper,
    cardDateWrapper,
    cardCvvWrapper,
    formButton,
  ]);


  return el('.card', titleCard, creditCardWrapper, form);
};

//! Создаем Wrapper(Оболочку)

const renderWrapper = () => el('.wrapper', createCard());

setChildren(document.body, renderWrapper());
