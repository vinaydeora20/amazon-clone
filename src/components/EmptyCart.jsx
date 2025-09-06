import { Link } from 'react-router-dom';
import SavedForLater from './SavedForLater';

const EmptyCart = () => {
    return (
      <div className='p-2'>
      <h3>Your Shopping Cart is Empty</h3>
      <SavedForLater/>
      </div>
        
    );
};

export default EmptyCart;
