import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { selectAuthorizationStatus } from '../../store/selectors';
import { AuthorizationStatus } from '../../types/authorization';
import Spinner from '../spinner/spinner';

type PrivateRouteProps = {
  children: JSX.Element;
};

function PrivateRoute({ children }: PrivateRouteProps): JSX.Element {
  const authorizationStatus = useSelector(selectAuthorizationStatus);

  if (authorizationStatus === AuthorizationStatus.Auth) {
    return children;
  }

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <Spinner />;
  }

  return <Navigate to="/login" replace />;
}

export default PrivateRoute;
