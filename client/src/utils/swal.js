import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

export const toast = MySwal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  customClass: {
    popup: 'rounded-lg shadow-lg border border-gray-100',
  }
});

export const confirmModal = MySwal.mixin({
  customClass: {
    confirmButton: 'bg-blue-600 text-white px-5 py-2 rounded-lg font-bold hover:bg-blue-700 mx-2',
    cancelButton: 'bg-gray-200 text-gray-800 px-5 py-2 rounded-lg font-bold hover:bg-gray-300 mx-2',
    popup: 'rounded-xl',
  },
  buttonsStyling: false,
});