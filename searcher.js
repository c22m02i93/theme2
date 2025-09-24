jQuery(document).ready(function() {
    jQuery( '#search_it').on('click',function(){
        var search_date = jQuery('#search_date').val();              
        jQuery.ajax({ type: "POST", url: ajaxurl, dataType: "json",  data: { action: "searcher", search_date : search_date}, success: function(report) { jQuery("#custom_search_result").html('<h2>'+report.msg+'</h2><br>'+report.posts+'<hr>'); },
    });
});