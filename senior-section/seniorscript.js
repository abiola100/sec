

        $(document).ready(function(){

    function simpleToggle(buttonSelector, contentSelector, changeText = false) {
        $(contentSelector).hide();

        $(buttonSelector).off('click').on('click', function(){

            $(contentSelector).toggle();

            // change text only when enabled
            if (changeText) {
                if ($(contentSelector).is(':visible')) {
                    
                    $(this).html('<b class="solme"> CLOSE THE SOLUTION 👈 click here </b>');

                } else {
                    
                    $(this).html('<b class="solme">SEE THE SOLUTION 👈 click here</b>');

                }
            }

        });
    }

    // normal toggle (no text change)
    simpleToggle('#eco', '#neco');

    // toggle with text change only for this class
    simpleToggle('.solution-click', '.solution', true);
    
    simpleToggle('.power-click', '.power', true);
    
    simpleToggle('.energy-click', '.energy', true);

    simpleToggle('.unit-types', '.unit-contents', false);

});



