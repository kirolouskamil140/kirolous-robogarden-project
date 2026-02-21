$(document).ready(function(){

    // Like / Dislike Toggle
    $('.like-btn').click(function(e){
        e.preventDefault();

        if($(this).hasClass('like')){
            $(this).removeClass('like').addClass('dislike');
            $(this).html('<i class="fa fa-thumbs-down"></i> Dislike');
        } 
        else {
            $(this).removeClass('dislike').addClass('like');
            $(this).html('<i class="fa fa-thumbs-up"></i> Like');
        }
    });

    // Contact Form Validation
    $('#submit_form').submit(function(e){
        e.preventDefault();

        if(!$('input[name=name]').val()){
            alert('Name field is required.');
            return;
        }

        if(!$('input[name=email]').val()){
            alert('Email field is required.');
            return;
        }

        if(!$('input[name=phone]').val()){
            alert('Phone field is required.');
            return;
        }

        if(!$('textarea[name=message]').val()){
            alert('Message field is required.');
            return;
        }

        $('#success_message').show();
    });

});