function toggleButton(selector) {
  const button = document.querySelector(selector);
  if (!button.classList.contains('is-toggled')) {

    //Before turning thisbutton ON,check if there is
    //already abuttonthat's turned ONand turn it OFF
    turnOffPreviousButton();

    button.classList.add('is-toggled');
  } else {
    button.classlist.remove('is-toggled');
  }
}

functionturnOffPreviousButton() {
  constpreviousButton= document.querySelector('.is-toggled');
  if (previousButton) {
    previousButton.classList.remove('is-toggled')
  }
}