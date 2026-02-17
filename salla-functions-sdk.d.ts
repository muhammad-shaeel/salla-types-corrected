interface FetchOptions {
  url?: string;
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  body?:
    | string
    | URLSearchParams
    | Record<string, string>
    | Array<[key: string, value: string]>
    | undefined;
  headers?: HeadersInit;
  searchParams?: boolean;
}
declare function export_default(options?: FetchOptions): Promise<unknown>;

declare function sleep(ms?: number): Promise<void>;

interface OriginalResponse {
  getOriginalResponse: () => unknown;
}

interface ResponseContract extends OriginalResponse {
  isSuccess: () => boolean;
  getMessage: () => string | null;
  getCode: () => number;
  getResult: () => unknown;
  setOriginalResponse: (result: unknown) => unknown;
  getOriginalResponse: () => unknown;
  setResult: (result: unknown) => unknown;
  toJson: () => unknown;
  toArray: () => unknown;
}

declare class hasParameter {
  protected parameters:
    | {
        get: (key: string) => unknown;
        set: (key: string, value: unknown) => void;
      }
    | undefined;
  constructor(parameters?: unknown);
  initialize(parameters?: unknown): this;
  protected getParameter(key: string): unknown;
  protected setParameter(key: string, value: unknown): this;
  toJson(): unknown;
  toArray(): unknown;
  protected getArrayMap(data: unknown): unknown;
}

declare class Response$1 extends hasParameter implements ResponseContract {
  static success(params: { success?: boolean; message?: string }): Response$1;
  static error(message: string, code?: number): Response$1;
  isSuccess(): boolean;
  getMessage(): string | null;
  getCode(): number;
  setCode(code: number): this;
  getResult(): unknown;
  setResult(result: unknown): this;
  getOriginalResponse(): unknown;
  setOriginalResponse(originalResponse: unknown): this;
}

declare class Message extends Response$1 {
  isSuccess(): boolean;
}

declare enum ShipmentStatusEnum {
  IN_PROGRESS = "in_progress",
  IN_TRANSIT = "in_transit",
  RECEIVED_AT_FINAL_HUB = "received_at_final_hub",
  TO_BE_REATTEMPTED = "to_be_reattempted",
  REATTEMPTED = "reattempted",
  UNABLE_TO_DELIVER = "unable_to_deliver",
  DELIVERING = "delivering",
  DELIVERED = "delivered",
  PARTIALLY_DELIVERED = "partially_delivered",
  SHIPPED = "shipped",
  CANCELLED = "cancelled",
  LOST = "lost",
  DAMAGED = "damaged",
  RETURN_TO_ORIGIN = "return_to_origin",
  RETURN_IN_PROGRESS = "return_in_progress",
}

interface ShipmentContract extends ResponseContract {
  setTrackingNumber: (trackingNumber: string | number) => this;
  setStatus: (status: ShipmentStatusEnum) => this;
  getStatus: () => ShipmentStatusEnum;
  getTrackingNumber: () => string | number;
  getPdfLabel: () => string | null;
  setPdfLabel: (label?: string) => this;
  setTrackingLink: (trackingLink?: string) => this;
  getTrackingLink: () => string | null;
  setStatusNote: (shipmentNote?: string) => this;
  getStatusNote: () => string | null;
  setShipmentNumber: (shipmentNumber: string | number) => this;
  getShipmentNumber: () => string | number;
  setCost: (cost: number) => this;
  getCost: () => number;
  setExternalCompanyName: (companyName: string) => this;
  getExternalCompanyName: () => string;
  setPolicyOptions: (options: Record<string, any>) => this;
  getPolicyOptions: () => Record<string, any>;
  setOrderId: (orderId: number) => this;
  getOrderId: () => number;
}

declare class Shipment extends Response$1 implements ShipmentContract {
  static success(params?: { success?: boolean; message?: string }): Shipment;
  static error(message: string, code?: number): Response$1;
  setStatus(status?: ShipmentStatusEnum): this;
  getStatus(): ShipmentStatusEnum;
  setTrackingNumber(trackingNumber: string | number): this;
  getTrackingNumber(): string;
  setPdfLabel(label?: string): this;
  getPdfLabel(): string;
  setTrackingLink(trackingLink?: string): this;
  getTrackingLink(): string;
  setStatusNote(statusNote?: string): this;
  getStatusNote(): string;
  setShipmentNumber(shipmentNumber: string | number): this;
  getShipmentNumber(): string;
  setCost(cost: number): this;
  getCost(): number;
  setExternalCompanyName(companyName: string): this;
  getExternalCompanyName(): string;
  setPolicyOptions(options: Record<string, any>): this;
  getPolicyOptions(): Record<string, any>;
  setOrderId(orderId: number): this;
  getOrderId(): number;
}

type ActionHandler = Record<string, () => unknown>;
declare const handler: (actions: ActionHandler) => {
  fetch: (req: Request, env: any, ctx: ExecutionContext) => Promise<Response>;
};

declare class CustomConsole {
  private readonly prefix;
  constructor(prefix?: string);
  private sendLog;
  log(...args: unknown[]): void;
  error(...args: unknown[]): void;
  warn(...args: unknown[]): void;
}
declare const consoleInstance: CustomConsole;

declare enum HttpStatus {
  OK = 200,
  CREATED = 201,
  ACCEPTED = 202,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  METHOD_NOT_ALLOWED = 405,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  TOO_MANY_REQUESTS = 429,
  INTERNAL_SERVER_ERROR = 500,
  NOT_IMPLEMENTED = 501,
  BAD_GATEWAY = 502,
  SERVICE_UNAVAILABLE = 503,
  GATEWAY_TIMEOUT = 504,
}

interface SuccessResponse<T = any> {
  success: true;
  data?: T;
  status?: number;
  message?: string;
}

interface ErrorResponse {
  success: false;
  status?: number;
  message: string;
  error: {
    message: string;
    fields?: Record<string, string[]>;
  };
}

// Create a type that explicitly rejects null, undefined, and void
// The & object ensures only object types can be assigned
type Resp<T = any> = (SuccessResponse<T> | ErrorResponse) & object;

declare class SuccessBuilder<T = any> {
  private _data?: T;
  private _status?: number;
  private _message?: string;
  private _hasData: boolean;
  get success(): true;
  get data(): T | undefined;
  get status(): number;
  get message(): string;
  setData(data: T): SuccessResponse<T> & object;
  setStatus(status: number): SuccessResponse<T> & object;
  setMessage(message: string): SuccessResponse<T> & object;
  toJSON(): SuccessResponse<T> & object;
}

declare class ErrorBuilder {
  private _status?: number;
  private _message?: string;
  private _errorMessage?: string;
  private _fields?: Record<string, string[]>;
  private _hasErrorMessage: boolean;
  private _hasFields: boolean;
  get success(): false;
  get status(): number;
  get message(): string;
  get errorMessage(): string | undefined;
  get fields(): Record<string, string[]> | undefined;
  get error():
    | {
        message?: string;
        fields?: Record<string, string[]>;
      }
    | undefined;
  setStatus(status: number): ErrorResponse & object;
  setMessage(message: string, fields?: Record<string, string[]>): ErrorResponse & object;
  setFields(message: string, fields: Record<string, string[]>): ErrorResponse & object;
  toJSON(): ErrorResponse & object;
}

declare namespace RespFactory {
  function success<T = any>(): SuccessBuilder<T>;
  function error(): ErrorBuilder;
}

declare const Resp: typeof RespFactory;

interface ShipmentActionResponse {
  success: boolean;
  message: string;
  data?: Record<string, any>;
}

interface PolicyOptionsObject {
  boxes: number;
}

interface CODObject {
  amount: number;
}

interface ShippingAddressObject {
  name: string;
  email: string;
  phone: string;
  address_line: string;
  postal_code: string;
  block: string;
  city: string;
  latitude: number;
  longitude: number;
}

interface CreateShipmentActionDataType {
  id: number;
  order_reference_id?: number;
  reference_id?: number;
  billing_account: string;
  shippingType: string;
  secret: string;
  cash_on_delivery?: CODObject;
  ship_to: ShippingAddressObject;
  ship_from: ShippingAddressObject;
  total_weight: {
    value: number;
  };
  meta: {
    policy_options: PolicyOptionsObject;
    app_id?: string;
  };
}

interface CancelShipmentActionDataType {
  id?: number;
  reference_id?: number;
  shipping_number?: string;
  billing_account?: string;
  shipment_type?: string;
}

interface CompanyEnvType {
  is: () => boolean;
  get: (key: string) => unknown;
}

interface CompanyContext {
  payload: {
    data: CreateShipmentActionDataType | CancelShipmentActionDataType;
    merchant: number;
    env: CompanyEnvType;
  };
  settings: object;
  merchant: {
    id: number | string;
    [key: string]: any;
  };
}
