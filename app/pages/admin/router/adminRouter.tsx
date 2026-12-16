import { Route } from 'react-router-dom';
import { RoleCode } from '@/types';
import { RoleGuard } from '@/router/guards/';
import { Admin } from '../admin';
import { ROUTE_PATHS } from '@/router/route-paths';
import Categories from '../category/category';
import Products from '../product/products';

export function AdminRoutes() {
  return (
    <Route
      element={
        <RoleGuard allowedRoles={[RoleCode.ADMIN, RoleCode.SUPER_ADMIN]} />
      }
    >
      <Route path={ROUTE_PATHS.admin.root} element={<Admin />}></Route>
      <Route
        path={ROUTE_PATHS.admin.category.root}
        element={<Categories />}
      ></Route>
      <Route path={ROUTE_PATHS.admin.product.root} element={<Products />} />
    </Route>
  );
}
