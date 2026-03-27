$(document).ready(function () {
    // When the "Tell Me More!" button is clicked
    $('#userprofile').on('click', function () {
        // Open the reservation modal
        $('#reservationModal').modal('show');
    });
    
    $('#confirmReservation').click(function () {
        $('#reservationModal').modal('hide');
    })
    });