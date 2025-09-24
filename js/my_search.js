jQuery(function ($) {
        $('#filter').submit(function () {
            var filter = $(this);
            $.ajax({
               type: "POST",
   dataType : 'json'
                url: ajaxurl, // обработчик
                data: filter.serialize(), // данные
                type: filter.attr('method'), // тип запроса
                beforeSend: function (xhr) {
                    filter.find('button').text('Загружаю...'); // изменяем текст кнопки
                },
                success: function (data) {
      $('.items_info').html(data.items_info);
      $('.items').append(data.items); 
                }
            });
            return false;
        });
    });