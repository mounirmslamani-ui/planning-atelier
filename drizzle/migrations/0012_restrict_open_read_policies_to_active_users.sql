CREATE OR REPLACE FUNCTION public.is_active_user(_uid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = _uid AND status = 'active')
$$;
REVOKE EXECUTE ON FUNCTION public.is_active_user(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.is_active_user(uuid) TO authenticated, service_role;

ALTER POLICY operators_select ON public.operators USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY equipments_select ON public.equipments USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY qc_entries_select ON public.quality_control_entries USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY "Authenticated can read" ON public.material_units USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY delivered_orders_select ON public.delivered_orders USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY "Authenticated can read" ON public.material_grades USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY materials_select ON public.materials USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY clients_select ON public.clients USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY user_rights_select ON public.user_rights USING (user_id = (select auth.uid()) OR (select public.is_active_user((select auth.uid()))));
ALTER POLICY audit_log_insert_auth ON public.audit_log WITH CHECK (user_id = (select auth.uid()) AND (select public.is_active_user((select auth.uid()))));
ALTER POLICY "Authenticated full access production_steps" ON public.production_steps USING ((select public.is_active_user((select auth.uid())))) WITH CHECK ((select public.is_active_user((select auth.uid()))));
ALTER POLICY profiles_select_all_auth ON public.profiles USING (id = (select auth.uid()) OR (select public.is_active_user((select auth.uid()))));
ALTER POLICY "Authenticated full access delivery_entries" ON public.delivery_entries USING ((select public.is_active_user((select auth.uid())))) WITH CHECK ((select public.is_active_user((select auth.uid()))));
ALTER POLICY cancelled_orders_select ON public.cancelled_orders USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY rights_catalog_select ON public.rights_catalog USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY order_attachments_select ON public.order_attachments USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY "Authenticated full access production_records" ON public.production_records USING ((select public.is_active_user((select auth.uid())))) WITH CHECK ((select public.is_active_user((select auth.uid()))));
ALTER POLICY subcontractors_select ON public.subcontractors USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY operations_select ON public.operations USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY "Authenticated full access orders" ON public.orders USING ((select public.is_active_user((select auth.uid())))) WITH CHECK ((select public.is_active_user((select auth.uid()))));
ALTER POLICY "Authenticated can read" ON public.suppliers USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY material_suppliers_select ON public.material_suppliers USING ((select public.is_active_user((select auth.uid()))));
ALTER POLICY order_attachments_objects_select ON storage.objects USING (bucket_id = 'order-attachments' AND (select public.is_active_user((select auth.uid()))) AND EXISTS (SELECT 1 FROM public.order_attachments oa WHERE oa.file_path = storage.objects.name));