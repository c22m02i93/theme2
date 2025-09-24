jQuery(document).ready(function($) {
  $('#filter-form').submit(function(e) {
    e.preventDefault(); // отключение стандартной отправки формы

    var startDate = $('#start-date').val();
    var endDate = $('#end-date').val();

    $.post(
      ajaxurl, // URL для отправки AJAX-запроса, предоставленный WordPress
      {
        action: 'filter_records',
        start_date: startDate,
        end_date: endDate
      },
      function(response) {
        $('#result').html(response);
      }
    );
  });
});