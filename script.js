$(function () {
  const THEME_KEY = 'fpTheme';
  const FONT_KEY  = 'fpFontSize';

  function applyTheme(theme) {
    if (theme === 'light') {
      $('body').addClass('light-bg');
    } else {
      $('body').removeClass('light-bg');
    }
  }

 
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);

  $('#theme-toggle').on('click', function () {
    const isLight = $('body').hasClass('light-bg');
    const newTheme = isLight ? 'dark' : 'light';
    applyTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
  });


  let currentSize = parseFloat($('body').css('font-size')) || 16;

  const savedFontSize = localStorage.getItem(FONT_KEY);
  if (savedFontSize) {
    currentSize = parseFloat(savedFontSize);
    $('body').css('font-size', currentSize + 'px');
  }


  function updateFontSize(newSize) {
    currentSize = newSize;
    $('body').css('font-size', currentSize + 'px');
    localStorage.setItem(FONT_KEY, currentSize);
  }


  $('#font-inc').on('click', function () {
    const newSize = Math.min(currentSize + 1, 22);
    updateFontSize(newSize);
  });

  $('#font-dec').on('click', function () {
    const newSize = Math.max(currentSize - 1, 12);
    updateFontSize(newSize);
  });


  if ($('#contact-form').length) {
    $('#form-message').hide();

    $('#contact-form').on('submit', function (event) {
      event.preventDefault();         
      $('#form-message').fadeIn();    
      this.reset();                   
    });
  }
});
