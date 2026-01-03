let autocomplete;

function initAutocomplete() {
  const addressInputs = document.querySelectorAll('[data-address]');

  if (typeof google !== 'undefined' && google.maps && google.maps.places) {
    addressInputs.forEach(input => {
      autocomplete = new google.maps.places.Autocomplete(input, {
        types: ['address'],
        componentRestrictions: {
          country: 'us'
        },
        fields: ['address_components', 'formatted_address', 'geometry']
      });

      autocomplete.addListener('place_changed', function() {
        const place = autocomplete.getPlace();
        fillInAddress(place, input);
      });

      input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          e.preventDefault();
        }
      });
    });
  }
}

function fillInAddress(place, inputElement) {
  const addressComponents = place.address_components;

  if (!addressComponents) {
    return;
  }

  let streetNumber = '';
  let route = '';
  let city = '';
  let state = '';
  let zipCode = '';
  let county = '';

  addressComponents.forEach(component => {
    const types = component.types;

    if (types.includes('street_number')) {
      streetNumber = component.long_name;
    }

    if (types.includes('route')) {
      route = component.long_name;
    }

    if (types.includes('locality')) {
      city = component.long_name;
    }

    if (types.includes('administrative_area_level_1')) {
      state = component.short_name;
    }

    if (types.includes('postal_code')) {
      zipCode = component.long_name;
    }

    if (types.includes('administrative_area_level_2')) {
      county = component.long_name;
    }
  });

  const fullAddress = `${streetNumber} ${route}`.trim();

  inputElement.dataset.streetAddress = fullAddress;
  inputElement.dataset.city = city;
  inputElement.dataset.state = state;
  inputElement.dataset.zipCode = zipCode;
  inputElement.dataset.county = county;
}

function initAutocompleteFallback() {
  const addressInputs = document.querySelectorAll('[data-address]');

  addressInputs.forEach(input => {
    input.placeholder = 'Enter Full Address*';

    input.addEventListener('blur', function() {
      if (this.value && this.value.length < 5) {
        this.setCustomValidity('Please enter a complete address');
        this.reportValidity();
      } else {
        this.setCustomValidity('');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', function() {
  if (typeof google !== 'undefined' && google.maps) {
    initAutocomplete();
  } else {
    setTimeout(initAutocompleteFallback, 1000);
  }
});

window.initAutocomplete = initAutocomplete;
window.fillInAddress = fillInAddress;
