export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string
          created_at: string
          details: NonNullable<Json>
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      cancelled_orders: {
        Row: {
          cancel_date: string
          client_name_snapshot: string | null
          created_at: string
          designation_snapshot: string
          id: string
          note: string | null
          order_date_snapshot: string | null
          order_id: string
          order_number_snapshot: string
          quantity_snapshot: number
          reason: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancel_date?: string
          client_name_snapshot?: string | null
          created_at?: string
          designation_snapshot: string
          id?: string
          note?: string | null
          order_date_snapshot?: string | null
          order_id: string
          order_number_snapshot: string
          quantity_snapshot?: number
          reason: string
          updated_at?: string
        }
        Update: {
          cancel_date?: string
          client_name_snapshot?: string | null
          created_at?: string
          designation_snapshot?: string
          id?: string
          note?: string | null
          order_date_snapshot?: string | null
          order_id?: string
          order_number_snapshot?: string
          quantity_snapshot?: number
          reason?: string
          updated_at?: string
        }
        Relationships: []
      }
      clients: {
        Row: {
          activity: string | null
          address_details: NonNullable<Json>
          addresses: string[]
          client_class: Database["public"]["Enums"]["client_class"] | null
          created_at: string
          emails: string[]
          id: string
          name: string
          phones: string[]
          representatives: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity?: string | null
          address_details?: NonNullable<Json>
          addresses?: string[]
          client_class?: Database["public"]["Enums"]["client_class"] | null
          created_at?: string
          emails?: string[]
          id?: string
          name: string
          phones?: string[]
          representatives?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          activity?: string | null
          address_details?: NonNullable<Json>
          addresses?: string[]
          client_class?: Database["public"]["Enums"]["client_class"] | null
          created_at?: string
          emails?: string[]
          id?: string
          name?: string
          phones?: string[]
          representatives?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      company_settings: {
        Row: {
          address_ar: string | null
          address_fr: string | null
          bank_details: string | null
          created_at: string
          created_by: string | null
          default_currency: string
          default_payment_days: number
          email: string | null
          footer_ar: string | null
          footer_fr: string | null
          id: string
          identifiers: NonNullable<Json>
          legal_mentions_ar: string | null
          legal_mentions_fr: string | null
          legal_name_ar: string | null
          legal_name_fr: string | null
          logo_path: string | null
          phone: string | null
          singleton: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address_ar?: string | null
          address_fr?: string | null
          bank_details?: string | null
          created_at?: string
          created_by?: string | null
          default_currency?: string
          default_payment_days?: number
          email?: string | null
          footer_ar?: string | null
          footer_fr?: string | null
          id?: string
          identifiers?: NonNullable<Json>
          legal_mentions_ar?: string | null
          legal_mentions_fr?: string | null
          legal_name_ar?: string | null
          legal_name_fr?: string | null
          logo_path?: string | null
          phone?: string | null
          singleton?: boolean
          updated_at?: string
        }
        Update: {
          address_ar?: string | null
          address_fr?: string | null
          bank_details?: string | null
          created_at?: string
          created_by?: string | null
          default_currency?: string
          default_payment_days?: number
          email?: string | null
          footer_ar?: string | null
          footer_fr?: string | null
          id?: string
          identifiers?: NonNullable<Json>
          legal_mentions_ar?: string | null
          legal_mentions_fr?: string | null
          legal_name_ar?: string | null
          legal_name_fr?: string | null
          logo_path?: string | null
          phone?: string | null
          singleton?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      credit_note_lines: {
        Row: {
          created_at: string
          created_by: string | null
          credit_note_id: string
          designation: string
          id: string
          invoice_line_id: string
          line_no: number
          line_tax: number
          line_total_ht: number
          line_total_ttc: number
          quantity: number
          tax_rate_percent: number
          unit_price_ht: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          credit_note_id: string
          designation: string
          id?: string
          invoice_line_id: string
          line_no: number
          line_tax?: number
          line_total_ht?: number
          line_total_ttc?: number
          quantity: number
          tax_rate_percent?: number
          unit_price_ht?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          credit_note_id?: string
          designation?: string
          id?: string
          invoice_line_id?: string
          line_no?: number
          line_tax?: number
          line_total_ht?: number
          line_total_ttc?: number
          quantity?: number
          tax_rate_percent?: number
          unit_price_ht?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "credit_note_lines_credit_note_id_fkey"
            columns: ["credit_note_id"]
            isOneToOne: false
            referencedRelation: "credit_notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_note_lines_invoice_line_id_fkey"
            columns: ["invoice_line_id"]
            isOneToOne: false
            referencedRelation: "invoice_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_notes: {
        Row: {
          cancel_reason: string | null
          cancelled_at: string | null
          client_id: string
          created_at: string
          created_by: string | null
          credit_date: string
          id: string
          invoice_id: string
          issued_at: string | null
          number: string | null
          party_snapshot: Json | null
          reason: string
          reason_category: string
          status: string
          subtotal_ht: number
          total_tax: number
          total_ttc: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          credit_date?: string
          id?: string
          invoice_id: string
          issued_at?: string | null
          number?: string | null
          party_snapshot?: Json | null
          reason: string
          reason_category: string
          status?: string
          subtotal_ht?: number
          total_tax?: number
          total_ttc?: number
          updated_at?: string
        }
        Update: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          credit_date?: string
          id?: string
          invoice_id?: string
          issued_at?: string | null
          number?: string | null
          party_snapshot?: Json | null
          reason?: string
          reason_category?: string
          status?: string
          subtotal_ht?: number
          total_tax?: number
          total_ttc?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "credit_notes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_notes_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      delivered_orders: {
        Row: {
          created_at: string
          delivered_qty: number | null
          delivery_date: string
          force_closed: boolean
          id: string
          invoice_date: string | null
          invoice_number: string | null
          observation: string | null
          order_id: string
          sale_price_status: Database["public"]["Enums"]["sale_price_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivered_qty?: number | null
          delivery_date?: string
          force_closed?: boolean
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          observation?: string | null
          order_id: string
          sale_price_status?: Database["public"]["Enums"]["sale_price_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          delivered_qty?: number | null
          delivery_date?: string
          force_closed?: boolean
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          observation?: string | null
          order_id?: string
          sale_price_status?: Database["public"]["Enums"]["sale_price_status"]
          updated_at?: string
        }
        Relationships: []
      }
      delivery_entries: {
        Row: {
          control_date: string
          created_at: string
          decision: Database["public"]["Enums"]["delivery_decision"]
          delivered_qty: number | null
          force_closed: boolean
          id: string
          moved_at: string
          order_id: string
        }
        ComputedFields: never
        Insert: {
          control_date?: string
          created_at?: string
          decision: Database["public"]["Enums"]["delivery_decision"]
          delivered_qty?: number | null
          force_closed?: boolean
          id?: string
          moved_at?: string
          order_id: string
        }
        Update: {
          control_date?: string
          created_at?: string
          decision?: Database["public"]["Enums"]["delivery_decision"]
          delivered_qty?: number | null
          force_closed?: boolean
          id?: string
          moved_at?: string
          order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_entries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_note_lines: {
        Row: {
          created_at: string
          created_by: string | null
          delivery_note_id: string
          designation: string
          id: string
          line_no: number
          order_id: string
          order_number: string
          quantity: number
          tax_rate_percent: number | null
          unit: string | null
          unit_price_ht: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          delivery_note_id: string
          designation: string
          id?: string
          line_no: number
          order_id: string
          order_number: string
          quantity: number
          tax_rate_percent?: number | null
          unit?: string | null
          unit_price_ht?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          delivery_note_id?: string
          designation?: string
          id?: string
          line_no?: number
          order_id?: string
          order_number?: string
          quantity?: number
          tax_rate_percent?: number | null
          unit?: string | null
          unit_price_ht?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_note_lines_delivery_note_id_fkey"
            columns: ["delivery_note_id"]
            isOneToOne: false
            referencedRelation: "delivery_notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_note_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_notes: {
        Row: {
          cancel_reason: string | null
          cancelled_at: string | null
          carrier_notes: string | null
          client_id: string
          created_at: string
          created_by: string | null
          delivery_address_snapshot: Json | null
          delivery_date: string
          id: string
          issued_at: string | null
          notes: string | null
          number: string | null
          party_snapshot: Json | null
          show_prices: boolean
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          carrier_notes?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          delivery_address_snapshot?: Json | null
          delivery_date?: string
          id?: string
          issued_at?: string | null
          notes?: string | null
          number?: string | null
          party_snapshot?: Json | null
          show_prices?: boolean
          status?: string
          updated_at?: string
        }
        Update: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          carrier_notes?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          delivery_address_snapshot?: Json | null
          delivery_date?: string
          id?: string
          issued_at?: string | null
          notes?: string | null
          number?: string | null
          party_snapshot?: Json | null
          show_prices?: boolean
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_notes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      document_sequences: {
        Row: {
          created_at: string
          created_by: string | null
          doc_type: string
          id: string
          last_number: number
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          doc_type: string
          id?: string
          last_number?: number
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          doc_type?: string
          id?: string
          last_number?: number
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      equipments: {
        Row: {
          capacity: string
          created_at: string
          designation: string
          id: string
          state: Database["public"]["Enums"]["equipment_state"]
          type: Database["public"]["Enums"]["equipment_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capacity?: string
          created_at?: string
          designation: string
          id?: string
          state?: Database["public"]["Enums"]["equipment_state"]
          type: Database["public"]["Enums"]["equipment_type"]
          updated_at?: string
        }
        Update: {
          capacity?: string
          created_at?: string
          designation?: string
          id?: string
          state?: Database["public"]["Enums"]["equipment_state"]
          type?: Database["public"]["Enums"]["equipment_type"]
          updated_at?: string
        }
        Relationships: []
      }
      goods_receipt_lines: {
        Row: {
          created_at: string
          created_by: string | null
          designation: string
          dimension_id: string | null
          format_id: string | null
          goods_receipt_id: string
          grade_id: string | null
          id: string
          invoiced_unit_price: number | null
          line_no: number
          line_total: number
          line_type: string
          observation: string | null
          price_history_id: string | null
          price_quantity: number | null
          price_unit_id: string | null
          purchase_order_line_id: string | null
          quantity_received: number
          received_weight_kg: number | null
          unit_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          designation: string
          dimension_id?: string | null
          format_id?: string | null
          goods_receipt_id: string
          grade_id?: string | null
          id?: string
          invoiced_unit_price?: number | null
          line_no: number
          line_total?: number
          line_type: string
          observation?: string | null
          price_history_id?: string | null
          price_quantity?: number | null
          price_unit_id?: string | null
          purchase_order_line_id?: string | null
          quantity_received: number
          received_weight_kg?: number | null
          unit_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          designation?: string
          dimension_id?: string | null
          format_id?: string | null
          goods_receipt_id?: string
          grade_id?: string | null
          id?: string
          invoiced_unit_price?: number | null
          line_no?: number
          line_total?: number
          line_type?: string
          observation?: string | null
          price_history_id?: string | null
          price_quantity?: number | null
          price_unit_id?: string | null
          purchase_order_line_id?: string | null
          quantity_received?: number
          received_weight_kg?: number | null
          unit_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "goods_receipt_lines_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "material_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_lines_format_id_fkey"
            columns: ["format_id"]
            isOneToOne: false
            referencedRelation: "material_formats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_lines_goods_receipt_id_fkey"
            columns: ["goods_receipt_id"]
            isOneToOne: false
            referencedRelation: "goods_receipts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_lines_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "material_grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_lines_material_fk"
            columns: ["grade_id", "format_id", "dimension_id"]
            isOneToOne: false
            referencedRelation: "materials"
            referencedColumns: ["grade_id", "format_id", "dimension_id"]
          },
          {
            foreignKeyName: "goods_receipt_lines_price_history_id_fkey"
            columns: ["price_history_id"]
            isOneToOne: false
            referencedRelation: "material_last_purchase_price"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_lines_price_history_id_fkey"
            columns: ["price_history_id"]
            isOneToOne: false
            referencedRelation: "material_purchase_prices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_lines_price_unit_id_fkey"
            columns: ["price_unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_lines_purchase_order_line_id_fkey"
            columns: ["purchase_order_line_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_lines_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
        ]
      }
      goods_receipts: {
        Row: {
          cancel_reason: string | null
          cancelled_at: string | null
          created_at: string
          created_by: string | null
          id: string
          issued_at: string | null
          notes: string | null
          number: string | null
          party_snapshot: Json | null
          purchase_order_id: string | null
          received_date: string
          status: string
          supplier_delivery_ref: string | null
          supplier_id: string
          supplier_invoice_ref: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          issued_at?: string | null
          notes?: string | null
          number?: string | null
          party_snapshot?: Json | null
          purchase_order_id?: string | null
          received_date?: string
          status?: string
          supplier_delivery_ref?: string | null
          supplier_id: string
          supplier_invoice_ref?: string | null
          updated_at?: string
        }
        Update: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          issued_at?: string | null
          notes?: string | null
          number?: string | null
          party_snapshot?: Json | null
          purchase_order_id?: string | null
          received_date?: string
          status?: string
          supplier_delivery_ref?: string | null
          supplier_id?: string
          supplier_invoice_ref?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "goods_receipts_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipts_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      health_incidents: {
        Row: {
          created_at: string
          details: NonNullable<Json>
          error_code: string | null
          error_message: string | null
          error_type: string
          http_status: number | null
          id: string
          occurred_at: string
          source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: NonNullable<Json>
          error_code?: string | null
          error_message?: string | null
          error_type?: string
          http_status?: number | null
          id?: string
          occurred_at?: string
          source?: string
        }
        Update: {
          created_at?: string
          details?: NonNullable<Json>
          error_code?: string | null
          error_message?: string | null
          error_type?: string
          http_status?: number | null
          id?: string
          occurred_at?: string
          source?: string
        }
        Relationships: []
      }
      holidays: {
        Row: {
          created_at: string
          date: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      invoice_lines: {
        Row: {
          created_at: string
          created_by: string | null
          delivery_note_line_id: string | null
          designation: string
          id: string
          invoice_id: string
          line_no: number
          line_tax: number
          line_total_ht: number
          line_total_ttc: number
          order_id: string | null
          quantity: number
          tax_rate_id: string | null
          tax_rate_percent: number
          unit: string | null
          unit_price_ht: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          delivery_note_line_id?: string | null
          designation: string
          id?: string
          invoice_id: string
          line_no: number
          line_tax?: number
          line_total_ht?: number
          line_total_ttc?: number
          order_id?: string | null
          quantity: number
          tax_rate_id?: string | null
          tax_rate_percent?: number
          unit?: string | null
          unit_price_ht?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          delivery_note_line_id?: string | null
          designation?: string
          id?: string
          invoice_id?: string
          line_no?: number
          line_tax?: number
          line_total_ht?: number
          line_total_ttc?: number
          order_id?: string | null
          quantity?: number
          tax_rate_id?: string | null
          tax_rate_percent?: number
          unit?: string | null
          unit_price_ht?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoice_lines_delivery_note_line_id_fkey"
            columns: ["delivery_note_line_id"]
            isOneToOne: false
            referencedRelation: "delivery_note_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_lines_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_lines_tax_rate_id_fkey"
            columns: ["tax_rate_id"]
            isOneToOne: false
            referencedRelation: "tax_rates"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          amount_paid: number
          cancel_reason: string | null
          cancelled_at: string | null
          client_id: string
          created_at: string
          created_by: string | null
          currency: string
          due_date: string | null
          id: string
          invoice_date: string
          issued_at: string | null
          notes: string | null
          number: string | null
          party_snapshot: Json | null
          payment_terms: string | null
          stamp_duty_amount: number
          status: string
          subtotal_ht: number
          total_tax: number
          total_ttc: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          cancel_reason?: string | null
          cancelled_at?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          currency?: string
          due_date?: string | null
          id?: string
          invoice_date?: string
          issued_at?: string | null
          notes?: string | null
          number?: string | null
          party_snapshot?: Json | null
          payment_terms?: string | null
          stamp_duty_amount?: number
          status?: string
          subtotal_ht?: number
          total_tax?: number
          total_ttc?: number
          updated_at?: string
        }
        Update: {
          amount_paid?: number
          cancel_reason?: string | null
          cancelled_at?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          due_date?: string | null
          id?: string
          invoice_date?: string
          issued_at?: string | null
          notes?: string | null
          number?: string | null
          party_snapshot?: Json | null
          payment_terms?: string | null
          stamp_duty_amount?: number
          status?: string
          subtotal_ht?: number
          total_tax?: number
          total_ttc?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      material_densities: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          libelle: string
          unit: string
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          libelle: string
          unit?: string
          updated_at?: string
          value: number
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          libelle?: string
          unit?: string
          updated_at?: string
          value?: number
        }
        Relationships: []
      }
      material_dimensions: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          libelle: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          libelle: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          libelle?: string
          updated_at?: string
        }
        Relationships: []
      }
      material_formats: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          libelle_ar: string | null
          libelle_fr: string
          shape: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          libelle_ar?: string | null
          libelle_fr: string
          shape?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          libelle_ar?: string | null
          libelle_fr?: string
          shape?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      material_grades: {
        Row: {
          created_at: string
          density_id: string | null
          id: string
          is_active: boolean
          libelle_ar: string | null
          libelle_fr: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          density_id?: string | null
          id?: string
          is_active?: boolean
          libelle_ar?: string | null
          libelle_fr: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          density_id?: string | null
          id?: string
          is_active?: boolean
          libelle_ar?: string | null
          libelle_fr?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_grades_density_id_fkey"
            columns: ["density_id"]
            isOneToOne: false
            referencedRelation: "material_densities"
            referencedColumns: ["id"]
          },
        ]
      }
      material_purchase_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          id: string
          purchase_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          purchase_id: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          purchase_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "material_purchase_attachments_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "material_purchases"
            referencedColumns: ["id"]
          },
        ]
      }
      material_purchase_lines: {
        Row: {
          amount: number
          component_kind: string | null
          created_at: string
          created_by: string | null
          designation: string | null
          fee_label: string | null
          id: string
          is_active: boolean
          line_type: string
          material_id: string | null
          order_id: string | null
          order_item_id: string | null
          purchase_id: string
          quantity: number | null
          related_line_id: string | null
          unit_id: string | null
          unit_price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          component_kind?: string | null
          created_at?: string
          created_by?: string | null
          designation?: string | null
          fee_label?: string | null
          id?: string
          is_active?: boolean
          line_type: string
          material_id?: string | null
          order_id?: string | null
          order_item_id?: string | null
          purchase_id: string
          quantity?: number | null
          related_line_id?: string | null
          unit_id?: string | null
          unit_price?: number | null
          updated_at?: string
        }
        Update: {
          amount?: number
          component_kind?: string | null
          created_at?: string
          created_by?: string | null
          designation?: string | null
          fee_label?: string | null
          id?: string
          is_active?: boolean
          line_type?: string
          material_id?: string | null
          order_id?: string | null
          order_item_id?: string | null
          purchase_id?: string
          quantity?: number | null
          related_line_id?: string | null
          unit_id?: string | null
          unit_price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_purchase_lines_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_lines_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "material_purchases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_lines_related_line_id_fkey"
            columns: ["related_line_id"]
            isOneToOne: false
            referencedRelation: "material_purchase_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_lines_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
        ]
      }
      material_purchase_prices: {
        Row: {
          created_at: string
          created_by: string | null
          currency: string
          dimension_id: string | null
          document_ref: string | null
          format_id: string
          grade_id: string
          id: string
          is_active: boolean
          notes: string | null
          price_unit_id: string
          purchase_date: string
          quantity: number | null
          supplier_id: string | null
          unit_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          currency?: string
          dimension_id?: string | null
          document_ref?: string | null
          format_id: string
          grade_id: string
          id?: string
          is_active?: boolean
          notes?: string | null
          price_unit_id: string
          purchase_date: string
          quantity?: number | null
          supplier_id?: string | null
          unit_price: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          currency?: string
          dimension_id?: string | null
          document_ref?: string | null
          format_id?: string
          grade_id?: string
          id?: string
          is_active?: boolean
          notes?: string | null
          price_unit_id?: string
          purchase_date?: string
          quantity?: number | null
          supplier_id?: string | null
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_purchase_prices_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "material_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_prices_format_id_fkey"
            columns: ["format_id"]
            isOneToOne: false
            referencedRelation: "material_formats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_prices_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "material_grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_prices_price_unit_id_fkey"
            columns: ["price_unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_prices_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      material_purchases: {
        Row: {
          created_at: string
          created_by: string | null
          document_ref: string | null
          id: string
          is_active: boolean
          notes: string | null
          purchase_date: string
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          document_ref?: string | null
          id?: string
          is_active?: boolean
          notes?: string | null
          purchase_date: string
          supplier_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          document_ref?: string | null
          id?: string
          is_active?: boolean
          notes?: string | null
          purchase_date?: string
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_purchases_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      material_suppliers: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          material_id: string
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          material_id: string
          supplier_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          material_id?: string
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_suppliers_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_suppliers_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      material_units: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          libelle_ar: string | null
          libelle_fr: string
          mm_per_unit: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          libelle_ar?: string | null
          libelle_fr: string
          mm_per_unit?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          libelle_ar?: string | null
          libelle_fr?: string
          mm_per_unit?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      materials: {
        Row: {
          code: string
          created_at: string
          dimension_id: string
          format_id: string
          grade_id: string
          id: string
          is_active: boolean
          order_unit_id: string | null
          purchase_unit_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code?: string
          created_at?: string
          dimension_id: string
          format_id: string
          grade_id: string
          id?: string
          is_active?: boolean
          order_unit_id?: string | null
          purchase_unit_id?: string | null
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          dimension_id?: string
          format_id?: string
          grade_id?: string
          id?: string
          is_active?: boolean
          order_unit_id?: string | null
          purchase_unit_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "materials_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "material_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materials_format_id_fkey"
            columns: ["format_id"]
            isOneToOne: false
            referencedRelation: "material_formats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materials_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "material_grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materials_order_unit_id_fkey"
            columns: ["order_unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materials_purchase_unit_id_fkey"
            columns: ["purchase_unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
        ]
      }
      operations: {
        Row: {
          category: Database["public"]["Enums"]["operation_category"]
          created_at: string
          hourly_rate_1: number | null
          hourly_rate_2: number | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["operation_category"]
          created_at?: string
          hourly_rate_1?: number | null
          hourly_rate_2?: number | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["operation_category"]
          created_at?: string
          hourly_rate_1?: number | null
          hourly_rate_2?: number | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      operators: {
        Row: {
          created_at: string
          id: string
          main_equipment: string | null
          main_function: string
          name: string
          secondary_equipments: string[]
          secondary_functions: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          main_equipment?: string | null
          main_function: string
          name: string
          secondary_equipments?: string[]
          secondary_functions?: string[]
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          main_equipment?: string | null
          main_function?: string
          name?: string
          secondary_equipments?: string[]
          secondary_functions?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "operators_main_equipment_fkey"
            columns: ["main_equipment"]
            isOneToOne: false
            referencedRelation: "equipments"
            referencedColumns: ["id"]
          },
        ]
      }
      order_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          id: string
          order_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          order_id: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          order_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_attachments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          category: string
          client_id: string | null
          client_representative: string | null
          complementary_quantity: number | null
          created_at: string
          delivery_deadline: string | null
          designation: string
          display_order: number | null
          drawing_model: string | null
          frozen_order: boolean
          id: string
          instructions: string | null
          manual_sort_order: number | null
          material_received_date: string | null
          material_status: Database["public"]["Enums"]["resource_status"]
          notes_updated_at: string | null
          observation: string | null
          order_date: string
          order_number: string
          planned_deadline: string | null
          priority: Database["public"]["Enums"]["order_priority"] | null
          proforma_number: string | null
          prototype_deadline: string | null
          prototype_quantity: number | null
          quantity: number
          reintegrated_at: string | null
          sale_price_per_unit: number | null
          study_status: Database["public"]["Enums"]["resource_status"]
          technical_complexity: string | null
          tooling_status: Database["public"]["Enums"]["resource_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          client_id?: string | null
          client_representative?: string | null
          complementary_quantity?: number | null
          created_at?: string
          delivery_deadline?: string | null
          designation: string
          display_order?: number | null
          drawing_model?: string | null
          frozen_order?: boolean
          id?: string
          instructions?: string | null
          manual_sort_order?: number | null
          material_received_date?: string | null
          material_status?: Database["public"]["Enums"]["resource_status"]
          notes_updated_at?: string | null
          observation?: string | null
          order_date?: string
          order_number: string
          planned_deadline?: string | null
          priority?: Database["public"]["Enums"]["order_priority"] | null
          proforma_number?: string | null
          prototype_deadline?: string | null
          prototype_quantity?: number | null
          quantity?: number
          reintegrated_at?: string | null
          sale_price_per_unit?: number | null
          study_status?: Database["public"]["Enums"]["resource_status"]
          technical_complexity?: string | null
          tooling_status?: Database["public"]["Enums"]["resource_status"]
          updated_at?: string
        }
        Update: {
          category?: string
          client_id?: string | null
          client_representative?: string | null
          complementary_quantity?: number | null
          created_at?: string
          delivery_deadline?: string | null
          designation?: string
          display_order?: number | null
          drawing_model?: string | null
          frozen_order?: boolean
          id?: string
          instructions?: string | null
          manual_sort_order?: number | null
          material_received_date?: string | null
          material_status?: Database["public"]["Enums"]["resource_status"]
          notes_updated_at?: string | null
          observation?: string | null
          order_date?: string
          order_number?: string
          planned_deadline?: string | null
          priority?: Database["public"]["Enums"]["order_priority"] | null
          proforma_number?: string | null
          prototype_deadline?: string | null
          prototype_quantity?: number | null
          quantity?: number
          reintegrated_at?: string | null
          sale_price_per_unit?: number | null
          study_status?: Database["public"]["Enums"]["resource_status"]
          technical_complexity?: string | null
          tooling_status?: Database["public"]["Enums"]["resource_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_allocations: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          id: string
          invoice_id: string
          payment_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id: string
          payment_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id?: string
          payment_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_allocations_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_allocations_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          cancel_reason: string | null
          cancelled_at: string | null
          client_id: string
          created_at: string
          created_by: string | null
          id: string
          method: string
          notes: string | null
          payment_date: string
          reference: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          cancel_reason?: string | null
          cancelled_at?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          method: string
          notes?: string | null
          payment_date?: string
          reference?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          cancel_reason?: string | null
          cancelled_at?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          method?: string
          notes?: string | null
          payment_date?: string
          reference?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      production_records: {
        Row: {
          actual_duration: number
          billable_hours: number | null
          client_name_snapshot: string | null
          created_at: string
          designation_snapshot: string | null
          end_time: string | null
          id: string
          non_billable_hours: number
          non_billable_reason: string | null
          operation_id: string
          operation_name_snapshot: string | null
          operator_id: string
          order_id: string
          order_number_snapshot: string | null
          pause_comment: string | null
          pause_minutes: number | null
          quantity_snapshot: number | null
          start_time: string | null
          step_id: string
          validated_at: string
          work_date: string | null
          work_status: string
        }
        ComputedFields: never
        Insert: {
          actual_duration?: number
          billable_hours?: number | null
          client_name_snapshot?: string | null
          created_at?: string
          designation_snapshot?: string | null
          end_time?: string | null
          id?: string
          non_billable_hours?: number
          non_billable_reason?: string | null
          operation_id: string
          operation_name_snapshot?: string | null
          operator_id: string
          order_id: string
          order_number_snapshot?: string | null
          pause_comment?: string | null
          pause_minutes?: number | null
          quantity_snapshot?: number | null
          start_time?: string | null
          step_id: string
          validated_at?: string
          work_date?: string | null
          work_status?: string
        }
        Update: {
          actual_duration?: number
          billable_hours?: number | null
          client_name_snapshot?: string | null
          created_at?: string
          designation_snapshot?: string | null
          end_time?: string | null
          id?: string
          non_billable_hours?: number
          non_billable_reason?: string | null
          operation_id?: string
          operation_name_snapshot?: string | null
          operator_id?: string
          order_id?: string
          order_number_snapshot?: string | null
          pause_comment?: string | null
          pause_minutes?: number | null
          quantity_snapshot?: number | null
          start_time?: string | null
          step_id?: string
          validated_at?: string
          work_date?: string | null
          work_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_records_operation_id_fkey"
            columns: ["operation_id"]
            isOneToOne: false
            referencedRelation: "operations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_records_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_records_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      production_steps: {
        Row: {
          created_at: string
          depends_on: string | null
          depends_on_percentage: number | null
          end_date: string | null
          end_time: string | null
          equipment_ids: string[]
          estimated_duration: number
          frozen: boolean
          hourly_rate: number | null
          id: string
          material_deadline: string | null
          material_status: Database["public"]["Enums"]["resource_status"]
          non_billable: boolean
          operation_id: string
          operator_id: string | null
          order_id: string
          planning_order: number | null
          raw_material_items: NonNullable<Json>
          raw_material_not_applicable: boolean
          resource_notes: string | null
          shift_ended_date: string | null
          shift_started_date: string | null
          special_tooling_items: NonNullable<Json>
          special_tooling_not_applicable: boolean
          start_date: string | null
          start_time: string | null
          step_notes: string | null
          step_order: number
          study_completed_date: string | null
          study_deadline: string | null
          study_status: Database["public"]["Enums"]["resource_status"]
          subcontracting_cost: number | null
          subcontracting_deadline: string | null
          subcontracting_done: boolean
          subcontracting_in_progress: boolean
          subcontracting_margin: number | null
          subcontracting_received_date: string | null
          subcontractor_id: string | null
          tooling_deadline: string | null
          tooling_received_date: string | null
          tooling_status: Database["public"]["Enums"]["resource_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          depends_on?: string | null
          depends_on_percentage?: number | null
          end_date?: string | null
          end_time?: string | null
          equipment_ids?: string[]
          estimated_duration?: number
          frozen?: boolean
          hourly_rate?: number | null
          id?: string
          material_deadline?: string | null
          material_status?: Database["public"]["Enums"]["resource_status"]
          non_billable?: boolean
          operation_id: string
          operator_id?: string | null
          order_id: string
          planning_order?: number | null
          raw_material_items?: NonNullable<Json>
          raw_material_not_applicable?: boolean
          resource_notes?: string | null
          shift_ended_date?: string | null
          shift_started_date?: string | null
          special_tooling_items?: NonNullable<Json>
          special_tooling_not_applicable?: boolean
          start_date?: string | null
          start_time?: string | null
          step_notes?: string | null
          step_order?: number
          study_completed_date?: string | null
          study_deadline?: string | null
          study_status?: Database["public"]["Enums"]["resource_status"]
          subcontracting_cost?: number | null
          subcontracting_deadline?: string | null
          subcontracting_done?: boolean
          subcontracting_in_progress?: boolean
          subcontracting_margin?: number | null
          subcontracting_received_date?: string | null
          subcontractor_id?: string | null
          tooling_deadline?: string | null
          tooling_received_date?: string | null
          tooling_status?: Database["public"]["Enums"]["resource_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          depends_on?: string | null
          depends_on_percentage?: number | null
          end_date?: string | null
          end_time?: string | null
          equipment_ids?: string[]
          estimated_duration?: number
          frozen?: boolean
          hourly_rate?: number | null
          id?: string
          material_deadline?: string | null
          material_status?: Database["public"]["Enums"]["resource_status"]
          non_billable?: boolean
          operation_id?: string
          operator_id?: string | null
          order_id?: string
          planning_order?: number | null
          raw_material_items?: NonNullable<Json>
          raw_material_not_applicable?: boolean
          resource_notes?: string | null
          shift_ended_date?: string | null
          shift_started_date?: string | null
          special_tooling_items?: NonNullable<Json>
          special_tooling_not_applicable?: boolean
          start_date?: string | null
          start_time?: string | null
          step_notes?: string | null
          step_order?: number
          study_completed_date?: string | null
          study_deadline?: string | null
          study_status?: Database["public"]["Enums"]["resource_status"]
          subcontracting_cost?: number | null
          subcontracting_deadline?: string | null
          subcontracting_done?: boolean
          subcontracting_in_progress?: boolean
          subcontracting_margin?: number | null
          subcontracting_received_date?: string | null
          subcontractor_id?: string | null
          tooling_deadline?: string | null
          tooling_received_date?: string | null
          tooling_status?: Database["public"]["Enums"]["resource_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_steps_depends_on_fkey"
            columns: ["depends_on"]
            isOneToOne: false
            referencedRelation: "production_steps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_steps_operation_id_fkey"
            columns: ["operation_id"]
            isOneToOne: false
            referencedRelation: "operations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_steps_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_steps_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_steps_subcontractor_id_fkey"
            columns: ["subcontractor_id"]
            isOneToOne: false
            referencedRelation: "subcontractors"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          force_password_change: boolean
          id: string
          role: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          force_password_change?: boolean
          id: string
          role?: string
          status?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          force_password_change?: boolean
          id?: string
          role?: string
          status?: string
        }
        Relationships: []
      }
      purchase_order_lines: {
        Row: {
          created_at: string
          created_by: string | null
          designation: string
          dimension_id: string | null
          estimated_weight_kg: number | null
          format_id: string | null
          grade_id: string | null
          id: string
          line_no: number
          line_tax: number
          line_total_ht: number
          line_total_ttc: number
          line_type: string
          observation: string | null
          price_quantity: number | null
          price_unit_id: string | null
          purchase_order_id: string
          quantity: number
          source_item_id: string | null
          source_order_id: string | null
          source_step_id: string | null
          tax_rate_id: string | null
          tax_rate_percent: number
          unit_id: string | null
          unit_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          designation: string
          dimension_id?: string | null
          estimated_weight_kg?: number | null
          format_id?: string | null
          grade_id?: string | null
          id?: string
          line_no: number
          line_tax?: number
          line_total_ht?: number
          line_total_ttc?: number
          line_type: string
          observation?: string | null
          price_quantity?: number | null
          price_unit_id?: string | null
          purchase_order_id: string
          quantity?: number
          source_item_id?: string | null
          source_order_id?: string | null
          source_step_id?: string | null
          tax_rate_id?: string | null
          tax_rate_percent?: number
          unit_id?: string | null
          unit_price?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          designation?: string
          dimension_id?: string | null
          estimated_weight_kg?: number | null
          format_id?: string | null
          grade_id?: string | null
          id?: string
          line_no?: number
          line_tax?: number
          line_total_ht?: number
          line_total_ttc?: number
          line_type?: string
          observation?: string | null
          price_quantity?: number | null
          price_unit_id?: string | null
          purchase_order_id?: string
          quantity?: number
          source_item_id?: string | null
          source_order_id?: string | null
          source_step_id?: string | null
          tax_rate_id?: string | null
          tax_rate_percent?: number
          unit_id?: string | null
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_lines_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "material_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_format_id_fkey"
            columns: ["format_id"]
            isOneToOne: false
            referencedRelation: "material_formats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "material_grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_material_fk"
            columns: ["grade_id", "format_id", "dimension_id"]
            isOneToOne: false
            referencedRelation: "materials"
            referencedColumns: ["grade_id", "format_id", "dimension_id"]
          },
          {
            foreignKeyName: "purchase_order_lines_price_unit_id_fkey"
            columns: ["price_unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_source_order_id_fkey"
            columns: ["source_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_source_step_id_fkey"
            columns: ["source_step_id"]
            isOneToOne: false
            referencedRelation: "production_steps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_tax_rate_id_fkey"
            columns: ["tax_rate_id"]
            isOneToOne: false
            referencedRelation: "tax_rates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_lines_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_orders: {
        Row: {
          cancel_reason: string | null
          cancelled_at: string | null
          created_at: string
          created_by: string | null
          currency: string
          expected_date: string | null
          id: string
          issued_at: string | null
          notes: string | null
          number: string | null
          order_date: string
          party_snapshot: Json | null
          payment_terms: string | null
          status: string
          subtotal_ht: number
          supplier_id: string
          total_tax: number
          total_ttc: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          expected_date?: string | null
          id?: string
          issued_at?: string | null
          notes?: string | null
          number?: string | null
          order_date?: string
          party_snapshot?: Json | null
          payment_terms?: string | null
          status?: string
          subtotal_ht?: number
          supplier_id: string
          total_tax?: number
          total_ttc?: number
          updated_at?: string
        }
        Update: {
          cancel_reason?: string | null
          cancelled_at?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          expected_date?: string | null
          id?: string
          issued_at?: string | null
          notes?: string | null
          number?: string | null
          order_date?: string
          party_snapshot?: Json | null
          payment_terms?: string | null
          status?: string
          subtotal_ht?: number
          supplier_id?: string
          total_tax?: number
          total_ttc?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      quality_control_entries: {
        Row: {
          accepted_qty: number | null
          control_date: string
          controlled_qty: number | null
          created_at: string
          decision: Database["public"]["Enums"]["qc_decision"] | null
          force_closed: boolean
          id: string
          order_id: string
          pending_qty: number | null
          rejected_qty: number | null
          rework_notes: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_qty?: number | null
          control_date?: string
          controlled_qty?: number | null
          created_at?: string
          decision?: Database["public"]["Enums"]["qc_decision"] | null
          force_closed?: boolean
          id?: string
          order_id: string
          pending_qty?: number | null
          rejected_qty?: number | null
          rework_notes?: string | null
        }
        Update: {
          accepted_qty?: number | null
          control_date?: string
          controlled_qty?: number | null
          created_at?: string
          decision?: Database["public"]["Enums"]["qc_decision"] | null
          force_closed?: boolean
          id?: string
          order_id?: string
          pending_qty?: number | null
          rejected_qty?: number | null
          rework_notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quality_control_entries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      rights_catalog: {
        Row: {
          champ_bouton: string
          formulaire: string
          id: string
          is_confidential: boolean
          libelle_ar: string | null
          libelle_fr: string | null
          ordre: number
          sous_formulaire: string
          tableau: string
        }
        ComputedFields: never
        Insert: {
          champ_bouton?: string
          formulaire?: string
          id?: string
          is_confidential?: boolean
          libelle_ar?: string | null
          libelle_fr?: string | null
          ordre: number
          sous_formulaire?: string
          tableau?: string
        }
        Update: {
          champ_bouton?: string
          formulaire?: string
          id?: string
          is_confidential?: boolean
          libelle_ar?: string | null
          libelle_fr?: string | null
          ordre?: number
          sous_formulaire?: string
          tableau?: string
        }
        Relationships: []
      }
      subcontractors: {
        Row: {
          address_details: NonNullable<Json>
          addresses: string[]
          company_name: string
          created_at: string
          emails: string[]
          id: string
          main_activity: string
          phones: string[]
          representatives: NonNullable<Json>
          secondary_activities: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address_details?: NonNullable<Json>
          addresses?: string[]
          company_name: string
          created_at?: string
          emails?: string[]
          id?: string
          main_activity: string
          phones?: string[]
          representatives?: NonNullable<Json>
          secondary_activities?: string[]
          updated_at?: string
        }
        Update: {
          address_details?: NonNullable<Json>
          addresses?: string[]
          company_name?: string
          created_at?: string
          emails?: string[]
          id?: string
          main_activity?: string
          phones?: string[]
          representatives?: NonNullable<Json>
          secondary_activities?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          is_internal_stock: boolean
          name: string
          notes: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          is_internal_stock?: boolean
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          is_internal_stock?: boolean
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      tax_rates: {
        Row: {
          code: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          kind: string
          libelle_ar: string | null
          libelle_fr: string
          rate_percent: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          libelle_ar?: string | null
          libelle_fr: string
          rate_percent: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          libelle_ar?: string | null
          libelle_fr?: string
          rate_percent?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      user_rights: {
        Row: {
          champ_bouton: string
          formulaire: string
          id: string
          niveau_acces: string
          sous_formulaire: string
          tableau: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          champ_bouton?: string
          formulaire?: string
          id?: string
          niveau_acces?: string
          sous_formulaire?: string
          tableau?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          champ_bouton?: string
          formulaire?: string
          id?: string
          niveau_acces?: string
          sous_formulaire?: string
          tableau?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_rights_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      material_last_purchase_price: {
        Row: {
          created_at: string | null
          created_by: string | null
          currency: string | null
          dimension_id: string | null
          document_ref: string | null
          format_id: string | null
          grade_id: string | null
          id: string | null
          is_active: boolean | null
          notes: string | null
          price_unit_id: string | null
          purchase_date: string | null
          quantity: number | null
          supplier_id: string | null
          supplier_name: string | null
          unit_price: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "material_purchase_prices_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "material_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_prices_format_id_fkey"
            columns: ["format_id"]
            isOneToOne: false
            referencedRelation: "material_formats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_prices_grade_id_fkey"
            columns: ["grade_id"]
            isOneToOne: false
            referencedRelation: "material_grades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_prices_price_unit_id_fkey"
            columns: ["price_unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_purchase_prices_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      material_supplier_last_prices: {
        Row: {
          is_active: boolean | null
          last_fee_amount: number | null
          last_fee_date: string | null
          last_fee_label: string | null
          last_price_date: string | null
          last_price_unit_id: string | null
          last_price_unit_label: string | null
          last_unit_price: number | null
          material_id: string | null
          material_supplier_id: string | null
          supplier_id: string | null
          supplier_name: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "material_purchase_lines_unit_id_fkey"
            columns: ["last_price_unit_id"]
            isOneToOne: false
            referencedRelation: "material_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_suppliers_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_suppliers_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      can_read: {
        Args: {
          _champ_bouton?: string
          _formulaire?: string
          _sous_formulaire?: string
          _tableau?: string
          _uid: string
        }
        Returns: boolean
      }
      can_read_commercial: { Args: { _uid: string }; Returns: boolean }
      can_write: {
        Args: {
          _champ_bouton?: string
          _formulaire?: string
          _sous_formulaire?: string
          _tableau?: string
          _uid: string
        }
        Returns: boolean
      }
      doc_is_auto: { Args: Record<PropertyKey, never>; Returns: boolean }
      doc_party_snapshot: {
        Args: { _id: string; _kind: string }
        Returns: Json
      }
      invoice_refresh_payment: { Args: { _inv: string }; Returns: undefined }
      is_active_user: { Args: { _uid: string }; Returns: boolean }
      is_admin: { Args: { _uid: string }; Returns: boolean }
      next_document_number: { Args: { _doc_type: string }; Returns: string }
      po_refresh_status: { Args: { _po: string }; Returns: undefined }
      record_material_purchase: {
        Args: {
          p_document_ref?: string
          p_fee_amount?: number
          p_fee_label?: string
          p_material_id: string
          p_purchase_date: string
          p_quantity: number
          p_supplier_id: string
          p_unit_id: string
          p_unit_price: number
        }
        Returns: string
      }
    }
    Enums: {
      client_class: "A" | "B" | "C" | "D" | "E"
      delivery_decision: "conforme" | "conforme-derogation"
      equipment_state:
        | "En marche"
        | "Mode dégradé"
        | "Maintenance/réparation"
        | "En panne"
      equipment_type:
        | "Fraiseuse conventionnelle"
        | "Tour conventionnel"
        | "Tour CNC"
        | "Rectifieuse plane"
        | "Rectifieuse cylindrique"
        | "Étau limeur"
        | "Perceuse à colonne"
        | "Four"
        | "Touret"
        | "Scie mécanique"
        | "Scie circulaire"
        | "Autres (Visseuse, meuleuse, perceuse, ...)"
        | "Plateau diviseur"
        | "Plateau circulaire"
        | "Tête taraudeuse"
      operation_category: "operator" | "subcontractor"
      order_priority: "P1" | "P2" | "P3" | "P4" | "undetermined" | "P5"
      qc_decision:
        | "conforme"
        | "reprise-retouche"
        | "conforme-derogation"
        | "non-conforme"
      resource_status:
        | "disponible"
        | "non-disponible"
        | "partiel"
        | "non-applicable"
      sale_price_status: "gratuit" | "non-calcule" | "non-valide" | "valide"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      client_class: ["A", "B", "C", "D", "E"],
      delivery_decision: ["conforme", "conforme-derogation"],
      equipment_state: [
        "En marche",
        "Mode dégradé",
        "Maintenance/réparation",
        "En panne",
      ],
      equipment_type: [
        "Fraiseuse conventionnelle",
        "Tour conventionnel",
        "Tour CNC",
        "Rectifieuse plane",
        "Rectifieuse cylindrique",
        "Étau limeur",
        "Perceuse à colonne",
        "Four",
        "Touret",
        "Scie mécanique",
        "Scie circulaire",
        "Autres (Visseuse, meuleuse, perceuse, ...)",
        "Plateau diviseur",
        "Plateau circulaire",
        "Tête taraudeuse",
      ],
      operation_category: ["operator", "subcontractor"],
      order_priority: ["P1", "P2", "P3", "P4", "undetermined", "P5"],
      qc_decision: [
        "conforme",
        "reprise-retouche",
        "conforme-derogation",
        "non-conforme",
      ],
      resource_status: [
        "disponible",
        "non-disponible",
        "partiel",
        "non-applicable",
      ],
      sale_price_status: ["gratuit", "non-calcule", "non-valide", "valide"],
    },
  },
} as const
