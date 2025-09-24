jQuery(document).ready(function($) {
    $('form').submit(function(e) {
        e.preventDefault(); // Предотвращаем стандартное поведение отправки формы

        var formData = $(this).serialize(); // Получаем данные формы
        $.ajax({
            url: ajaxurl, // URL для отправки запроса AJAX, который WordPress определяет автоматически
            type: 'GET',
            data: formData, // Данные формы
            success: function(response) {
                // Обновляем результаты поиска на странице
                $('#mpcth_archive_header').html(response);
            },
            error: function() {
                // Обработка ошибок, если они возникают
                alert('Произошла ошибка при выполнении запроса.');
            }
        });
    });
});
