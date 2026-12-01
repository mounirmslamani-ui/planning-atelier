ALTER POLICY "Authenticated can read" ON public.material_densities USING ((SELECT public.is_active_user((SELECT auth.uid()))));
ALTER POLICY "Authenticated can read" ON public.material_dimensions USING ((SELECT public.is_active_user((SELECT auth.uid()))));
ALTER POLICY "Authenticated can read" ON public.material_formats USING ((SELECT public.is_active_user((SELECT auth.uid()))));
ALTER POLICY holidays_select ON public.holidays USING ((SELECT public.is_active_user((SELECT auth.uid()))));