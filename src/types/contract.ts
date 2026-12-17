export interface Schemas {
  AddressOut: {
    id: string;
    recipient: string;
    phone: string;
    postal_code: string;
    address: string;
    address_detail: string | null;
    is_default: boolean;
  };
  CancelQuoteOut: {
    rate: number;
    refund: number;
    fee: number;
  };
  CancelStepOut: {
    until: string;
    refund_rate: number;
  };
  CancelTermsOut: {
    name: string;
    unit: "day" | "hour";
    free_minutes: number;
    tiers: Schemas["Tier"][];
    no_show_refund_rate: number;
    has_peak: boolean;
  };
  CartLineOut: {
    variant_id: string;
    product_id: string;
    name: string;
    option_label: string | null;
    image_url: string | null;
    list_price: number;
    unit_price: number;
    quantity: number;
    line_total: number;
    sellable: boolean;
    enough_stock: boolean;
    stock_left?: number | null;
    slot_id?: string | null;
    slot_starts_at?: string | null;
    inputs: Schemas["InputValue"][];
  };
  CartOut: {
    lines: Schemas["CartLineOut"][];
    items_total: number;
  };
  ClaimFault: "customer" | "seller";
  ClaimItemOut: {
    order_item_id: string;
    quantity: number;
    target_variant_id?: string | null;
  };
  ClaimKind: "cancel" | "exchange" | "return";
  ClaimOut: {
    id: string;
    order_id: string;
    kind: Schemas["ClaimKind"];
    status: Schemas["ClaimStatus"];
    fault: Schemas["ClaimFault"];
    reason: string;
    reason_code?: Schemas["ClaimReason"] | null;
    requested_by: Schemas["ClaimRequester"];
    items: Schemas["ClaimItemOut"][];
    refund_amount: number;
    refund_points: number;
    computed_amount: number;
    return_fee: number;
    coupon_clawback: number;
    shipping_charge: number;
    delivery_refund: number;
    point_shortfall: number;
    override_reason: string | null;
    hold_note: string | null;
    reject_reason: string | null;
    approve_note?: string | null;
    refund_due_at: string | null;
    response_due_at?: string | null;
    refunded_at: string | null;
    created_at: string;
    preview?: Schemas["RefundPreview"] | null;
    exchange_fee: number;
    exchange_payment: "none" | "open" | "paid" | "canceled" | "expired";
    exchange_pay_url?: string | null;
    return_tracking?: Schemas["ReturnTrackingOut"] | null;
  };
  ClaimPreviewOut: {
    item_amount: number;
    delivery_fee: number;
    withheld_back: number;
    return_fee: number;
    coupon_clawback: number;
    shipping_charge: number;
    cash: number;
    points: number;
    point_clawback: number;
    exchange_fee: number;
    point_shortfall: number;
  };
  ClaimReason: "change_of_mind" | "defective" | "wrong_item" | "damaged" | "late" | "other";
  ClaimRequester: "customer" | "partner";
  ClaimStatus: "requested" | "collecting" | "collected" | "held" | "completed" | "rejected" | "withdrawn";
  CustomerMessageOut: {
    kind: string;
    label: string;
    status: "sent" | "failed" | "skipped" | "queued";
    reason?: ("no_phone" | "duplicate" | "unreachable" | "sms") | null;
    at: string;
  };
  CustomerMessageResultOut: {
    status: "sent" | "failed" | "skipped" | "queued";
    reason?: ("no_phone" | "duplicate" | "unreachable" | "sms") | null;
  };
  CustomerProduct: {
    id: string;
    name: string;
    list_price: number;
    sale_price: number;
    cover_url: string | null;
    cover_cutout_url?: string | null;
    sold_out: boolean;
    sample: boolean;
    external?: Schemas["ExternalLink"] | null;
    slot_scope: string;
    season?: ("upcoming" | "ended") | null;
    available_from?: string | null;
    available_until?: string | null;
    includes?: string[] | null;
    category_id: string | null;
    option_name: string | null;
    variants: Schemas["CustomerVariant"][];
    images: string[];
    share_image?: string | null;
    detail: {
  [key: string]: unknown;
    } | null;
    non_returnable: boolean;
    notice?: Schemas["NoticeTableOut"] | null;
    detail_sections: Schemas["DetailSectionOut"][];
    inputs: Schemas["InputSpec"][];
    methods: ("ship" | "pickup" | "local" | "visit")[];
    dispatch?: Schemas["DispatchOut"] | null;
    cancel_terms?: Schemas["CancelTermsOut"] | null;
    adult_only: boolean;
    stay: boolean;
  };
  CustomerProductSummary: {
    id: string;
    name: string;
    list_price: number;
    sale_price: number;
    cover_url: string | null;
    cover_cutout_url?: string | null;
    sold_out: boolean;
    sample: boolean;
    external?: Schemas["ExternalLink"] | null;
    slot_scope: string;
    season?: ("upcoming" | "ended") | null;
    available_from?: string | null;
    available_until?: string | null;
    includes?: string[] | null;
    category_id?: string | null;
  };
  CustomerProvider: "kakao" | "naver" | "google";
  CustomerVariant: {
    id: string;
    label: string | null;
    price: number;
    in_stock: boolean;
    arrivals: number;
  };
  DepositOut: {
    bank_code: string;
    bank_name: string;
    account_number: string;
    holder: string | null;
    due_at: string;
    amount: number;
  };
  DetailSectionOut: {
    kind: string;
    rows: Schemas["NoticeRowOut"][];
    text?: string | null;
  };
  DispatchOut: {
    ships_by: string;
    make_days: number | null;
    cutoff_hour: number | null;
  };
  ExternalLink: {
    url: string;
    label: string;
  };
  Fulfillment: "ship" | "pickup" | "local" | "visit" | "none";
  InputSpec: {
    label: string;
    required: boolean;
    max_len: number;
  };
  InputValue: {
    label: string;
    value: string;
  };
  NoShowOut: {
    rate: number;
    fee: number;
    refund: number;
    point_refund: number;
  };
  NoticeRow: {
    title: string;
    body: string;
  };
  NoticeRowOut: {
    label: string;
    value: string;
  };
  NoticeTableOut: {
    group: string;
    rows: Schemas["NoticeRowOut"][];
    terms: Schemas["NoticeRowOut"][];
  };
  OrderClaimOut: {
    id: string;
    kind: Schemas["ClaimKind"];
    status: Schemas["ClaimStatus"];
    created_at: string;
    resolved_at: string | null;
    exchange_payment: "none" | "open" | "paid" | "canceled" | "expired";
  };
  OrderItemOut: {
    id: string;
    product_id: string | null;
    variant_id: string | null;
    product_name: string;
    option_label: string | null;
    list_price: number;
    unit_price: number;
    quantity: number;
    line_total: number;
    coupon_share: number;
    point_share: number;
    paid_amount: number;
    refunded_amount: number;
    returned_quantity: number;
    non_returnable: boolean;
    slot_starts_at?: string | null;
    inputs?: Schemas["InputValue"][] | null;
    image_url?: string | null;
  };
  OrderKind: "normal" | "custom";
  OrderOut: {
    id: string;
    number: string;
    status: Schemas["OrderStatus"];
    orderer_name: string;
    customer_id?: string | null;
    kind: Schemas["OrderKind"];
    fulfillment: Schemas["Fulfillment"];
    ship_recipient: string | null;
    ship_phone: string | null;
    ship_postal_code: string | null;
    ship_address: string | null;
    ship_address_detail: string | null;
    items_total: number;
    product_discount: number;
    coupon_discount: number;
    delivery_fee: number;
    region_fee: number;
    shipping_discount: number;
    point_used: number;
    total: number;
    created_at: string;
    expires_at: string | null;
    paid_at: string | null;
    shipped_at: string | null;
    delivered_at: string | null;
    confirm_due_at: string | null;
    completed_at: string | null;
    canceled_at: string | null;
    cancel_reason: Schemas["app__commerce__order__models__CancelReason"] | null;
    cancel_detail?: string | null;
    seller_refund?: Schemas["SellerRefundOut"] | null;
    no_show?: Schemas["NoShowOut"] | null;
    sold_out_candidates: string[];
    ship_due_at?: string | null;
    ready_at?: string | null;
    pickup?: Schemas["PickupOut"] | null;
    visit?: Schemas["VisitOut"] | null;
    cancel_closed: boolean;
    can_change_date: boolean;
    items: Schemas["OrderItemOut"][];
    shipments: Schemas["ShipmentOut"][];
    deposit?: Schemas["DepositOut"] | null;
    needs_refund_account: boolean;
    refund_waiting: boolean;
    receipt_url?: string | null;
    cancel_terms: Schemas["CancelTermsOut"][];
    cancel_schedule: Schemas["CancelStepOut"][];
    cancel_quote?: Schemas["CancelQuoteOut"] | null;
    cancel_fee: number;
    request_note?: string | null;
    orderer_phone?: string | null;
    prepared_at?: string | null;
    reshipments: Schemas["ShipmentOut"][];
    claims: Schemas["OrderClaimOut"][];
    customer_message?: Schemas["CustomerMessageResultOut"] | null;
    customer_messages: Schemas["CustomerMessageOut"][];
  };
  OrderStatus: "pending_payment" | "paid" | "preparing" | "shipped" | "delivered" | "completed" | "canceled";
  OrderSummary: {
    id: string;
    number: string;
    status: Schemas["OrderStatus"];
    fulfillment: Schemas["Fulfillment"];
    orderer_name: string;
    total: number;
    created_at: string;
    paid_at: string | null;
    first_item?: string | null;
    item_count: number;
    quantity: number;
    image_url?: string | null;
    ship_due_at?: string | null;
    payment_method?: string | null;
    use_at?: string | null;
  };
  PickupOut: {
    name: string;
    address: string;
    hours?: string | null;
    lat?: number | null;
    lng?: number | null;
  };
  ProductReviewsOut: {
    notice: Schemas["NoticeRow"][];
    count: number;
    average: number | null;
    items: Schemas["PublicReviewOut"][];
  };
  PublicReviewOut: {
    id: string;
    product_id: string;
    rating: number;
    body: string;
    author: string;
    option: string | null;
    reply: string | null;
    replied_at: string | null;
    created_at: string;
    photos: string[];
  };
  RefundPreview: {
    cash: number;
    points: number;
    coupon_clawback: number;
    shipping_charge: number;
    return_fee: number;
    gross: number;
    delivery_fee: number;
    point_shortfall: number;
  };
  ReturnTrackingOut: {
    carrier: string;
    carrier_name?: string | null;
    tracking_no: string;
  };
  ReviewOut: {
    id: string;
    product_id: string;
    rating: number;
    body: string;
    status: Schemas["app__commerce__review__models__ReviewStatus"];
    reply: string | null;
    replied_at: string | null;
    hidden_reason: string | null;
    appeal_note: string | null;
    created_at: string;
  };
  SellerRefundOut: {
    cash: number;
    points: number;
  };
  ShipmentOut: {
    carrier: string;
    carrier_name?: string | null;
    tracking_no: string;
    status: string;
    shipped_at: string | null;
    delivered_at: string | null;
  };
  StayAddOnChargeOut: {
    name: string;
    qty: number;
    amount: number;
  };
  StayBreakdownOut: {
    nights: number;
    night_prices: number[];
    room_total: number;
    extra_adults: number;
    extra_children: number;
    extra_total: number;
    add_ons: Schemas["StayAddOnChargeOut"][];
    add_on_total: number;
    onsite: Schemas["StayAddOnChargeOut"][];
    onsite_total: number;
  };
  Tier: {
    before: number;
    refund_rate: number;
    season: "any" | "peak" | "off";
    daytype: "any" | "weekday" | "weekend";
  };
  VisitOut: {
    name: string;
    address: string;
    lat?: number | null;
    lng?: number | null;
    check_in?: string | null;
    check_out?: string | null;
  };
  app__commerce__order__models__CancelReason: "customer" | "seller" | "expired" | "out_of_stock" | "coupon_unavailable" | "amount_mismatch" | "sale_stopped" | "slot_canceled" | "operator" | "no_show";
  app__commerce__review__models__ReviewStatus: "visible" | "hidden";
}
