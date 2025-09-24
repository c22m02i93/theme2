jQuery(document).ready(function($) {
    // При нажатии на кнопку фильтра
    $('#filter-button').click(function() {
        // Получите выбранные параметры фильтра
        var params = $('#filter-form').serialize();

        // Отправьте AJAX запрос
        $.ajax({
            type: 'POST',
            url: ajax_object.ajax_url,
            data: params,
            success: function(response) {
                // Замените содержимое контейнера результатов на ответ сервера
                $('#results-container').html(response);
            }
        });
    });

    // При нажатии на кнопку фильтра на странице записей
    $('#filter-button-on-page').click(function() {
        // Получите выбранные параметры фильтра
        var params = $('#filter-form-on-page').serialize();

        // Отправьте AJAX запрос
        $.ajax({
            type: 'POST',
            url: ajax_object.ajax_url,
            data: params,
            success: function(response) {
                // Замените содержимое контейнера результатов на ответ сервера
                $('#results-container-on-page').html(response);
            }
        });
    });

    // При изменении даты в поле ввода на странице записей
    $('#date-input-on-page').change(function() {
        // Обновите параметры фильтра
        var params = $('#filter-form-on-page').serialize();
        params += '&date=' + $(this).val();

        // Отправьте AJAX запрос
        $.ajax({
            type: 'POST',
            url: ajax_object.ajax_url,
            data: params,
            success: function(response) {
                // Замените содержимое контейнера результатов на ответ сервера
                $('#results-container-on-page').html(response);
            }
        });
    });
});
