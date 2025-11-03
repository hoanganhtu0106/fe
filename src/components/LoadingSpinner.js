import { ClipLoader } from 'react-spinners';

function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center">
      <ClipLoader color="#36d7b7" size={50} />
    </div>
  );
}
export default LoadingSpinner;