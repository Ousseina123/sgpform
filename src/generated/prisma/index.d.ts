
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Organization
 * 
 */
export type Organization = $Result.DefaultSelection<Prisma.$OrganizationPayload>
/**
 * Model Project
 * 
 */
export type Project = $Result.DefaultSelection<Prisma.$ProjectPayload>
/**
 * Model Risk
 * 
 */
export type Risk = $Result.DefaultSelection<Prisma.$RiskPayload>
/**
 * Model Budget
 * 
 */
export type Budget = $Result.DefaultSelection<Prisma.$BudgetPayload>
/**
 * Model Cofinancing
 * 
 */
export type Cofinancing = $Result.DefaultSelection<Prisma.$CofinancingPayload>
/**
 * Model Attachment
 * 
 */
export type Attachment = $Result.DefaultSelection<Prisma.$AttachmentPayload>
/**
 * Model Annex
 * 
 */
export type Annex = $Result.DefaultSelection<Prisma.$AnnexPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.organization`: Exposes CRUD operations for the **Organization** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Organizations
    * const organizations = await prisma.organization.findMany()
    * ```
    */
  get organization(): Prisma.OrganizationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.project`: Exposes CRUD operations for the **Project** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Projects
    * const projects = await prisma.project.findMany()
    * ```
    */
  get project(): Prisma.ProjectDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.risk`: Exposes CRUD operations for the **Risk** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Risks
    * const risks = await prisma.risk.findMany()
    * ```
    */
  get risk(): Prisma.RiskDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.budget`: Exposes CRUD operations for the **Budget** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Budgets
    * const budgets = await prisma.budget.findMany()
    * ```
    */
  get budget(): Prisma.BudgetDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.cofinancing`: Exposes CRUD operations for the **Cofinancing** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Cofinancings
    * const cofinancings = await prisma.cofinancing.findMany()
    * ```
    */
  get cofinancing(): Prisma.CofinancingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.attachment`: Exposes CRUD operations for the **Attachment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Attachments
    * const attachments = await prisma.attachment.findMany()
    * ```
    */
  get attachment(): Prisma.AttachmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.annex`: Exposes CRUD operations for the **Annex** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Annexes
    * const annexes = await prisma.annex.findMany()
    * ```
    */
  get annex(): Prisma.AnnexDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.16.3
   * Query Engine version: bb420e667c1820a8c05a38023385f6cc7ef8e83a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Organization: 'Organization',
    Project: 'Project',
    Risk: 'Risk',
    Budget: 'Budget',
    Cofinancing: 'Cofinancing',
    Attachment: 'Attachment',
    Annex: 'Annex'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "organization" | "project" | "risk" | "budget" | "cofinancing" | "attachment" | "annex"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Organization: {
        payload: Prisma.$OrganizationPayload<ExtArgs>
        fields: Prisma.OrganizationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrganizationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrganizationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          findFirst: {
            args: Prisma.OrganizationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrganizationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          findMany: {
            args: Prisma.OrganizationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>[]
          }
          create: {
            args: Prisma.OrganizationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          createMany: {
            args: Prisma.OrganizationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.OrganizationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          update: {
            args: Prisma.OrganizationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          deleteMany: {
            args: Prisma.OrganizationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrganizationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OrganizationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          aggregate: {
            args: Prisma.OrganizationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrganization>
          }
          groupBy: {
            args: Prisma.OrganizationGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrganizationGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrganizationCountArgs<ExtArgs>
            result: $Utils.Optional<OrganizationCountAggregateOutputType> | number
          }
        }
      }
      Project: {
        payload: Prisma.$ProjectPayload<ExtArgs>
        fields: Prisma.ProjectFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          findFirst: {
            args: Prisma.ProjectFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          findMany: {
            args: Prisma.ProjectFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>[]
          }
          create: {
            args: Prisma.ProjectCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          createMany: {
            args: Prisma.ProjectCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ProjectDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          update: {
            args: Prisma.ProjectUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          deleteMany: {
            args: Prisma.ProjectDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProjectUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          aggregate: {
            args: Prisma.ProjectAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProject>
          }
          groupBy: {
            args: Prisma.ProjectGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectCountAggregateOutputType> | number
          }
        }
      }
      Risk: {
        payload: Prisma.$RiskPayload<ExtArgs>
        fields: Prisma.RiskFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RiskFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RiskPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RiskFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RiskPayload>
          }
          findFirst: {
            args: Prisma.RiskFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RiskPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RiskFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RiskPayload>
          }
          findMany: {
            args: Prisma.RiskFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RiskPayload>[]
          }
          create: {
            args: Prisma.RiskCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RiskPayload>
          }
          createMany: {
            args: Prisma.RiskCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.RiskDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RiskPayload>
          }
          update: {
            args: Prisma.RiskUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RiskPayload>
          }
          deleteMany: {
            args: Prisma.RiskDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RiskUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RiskUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RiskPayload>
          }
          aggregate: {
            args: Prisma.RiskAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRisk>
          }
          groupBy: {
            args: Prisma.RiskGroupByArgs<ExtArgs>
            result: $Utils.Optional<RiskGroupByOutputType>[]
          }
          count: {
            args: Prisma.RiskCountArgs<ExtArgs>
            result: $Utils.Optional<RiskCountAggregateOutputType> | number
          }
        }
      }
      Budget: {
        payload: Prisma.$BudgetPayload<ExtArgs>
        fields: Prisma.BudgetFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BudgetFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BudgetPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BudgetFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BudgetPayload>
          }
          findFirst: {
            args: Prisma.BudgetFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BudgetPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BudgetFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BudgetPayload>
          }
          findMany: {
            args: Prisma.BudgetFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BudgetPayload>[]
          }
          create: {
            args: Prisma.BudgetCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BudgetPayload>
          }
          createMany: {
            args: Prisma.BudgetCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.BudgetDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BudgetPayload>
          }
          update: {
            args: Prisma.BudgetUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BudgetPayload>
          }
          deleteMany: {
            args: Prisma.BudgetDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BudgetUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BudgetUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BudgetPayload>
          }
          aggregate: {
            args: Prisma.BudgetAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBudget>
          }
          groupBy: {
            args: Prisma.BudgetGroupByArgs<ExtArgs>
            result: $Utils.Optional<BudgetGroupByOutputType>[]
          }
          count: {
            args: Prisma.BudgetCountArgs<ExtArgs>
            result: $Utils.Optional<BudgetCountAggregateOutputType> | number
          }
        }
      }
      Cofinancing: {
        payload: Prisma.$CofinancingPayload<ExtArgs>
        fields: Prisma.CofinancingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CofinancingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CofinancingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CofinancingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CofinancingPayload>
          }
          findFirst: {
            args: Prisma.CofinancingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CofinancingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CofinancingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CofinancingPayload>
          }
          findMany: {
            args: Prisma.CofinancingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CofinancingPayload>[]
          }
          create: {
            args: Prisma.CofinancingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CofinancingPayload>
          }
          createMany: {
            args: Prisma.CofinancingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.CofinancingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CofinancingPayload>
          }
          update: {
            args: Prisma.CofinancingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CofinancingPayload>
          }
          deleteMany: {
            args: Prisma.CofinancingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CofinancingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CofinancingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CofinancingPayload>
          }
          aggregate: {
            args: Prisma.CofinancingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCofinancing>
          }
          groupBy: {
            args: Prisma.CofinancingGroupByArgs<ExtArgs>
            result: $Utils.Optional<CofinancingGroupByOutputType>[]
          }
          count: {
            args: Prisma.CofinancingCountArgs<ExtArgs>
            result: $Utils.Optional<CofinancingCountAggregateOutputType> | number
          }
        }
      }
      Attachment: {
        payload: Prisma.$AttachmentPayload<ExtArgs>
        fields: Prisma.AttachmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AttachmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttachmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AttachmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttachmentPayload>
          }
          findFirst: {
            args: Prisma.AttachmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttachmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AttachmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttachmentPayload>
          }
          findMany: {
            args: Prisma.AttachmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttachmentPayload>[]
          }
          create: {
            args: Prisma.AttachmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttachmentPayload>
          }
          createMany: {
            args: Prisma.AttachmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.AttachmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttachmentPayload>
          }
          update: {
            args: Prisma.AttachmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttachmentPayload>
          }
          deleteMany: {
            args: Prisma.AttachmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AttachmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AttachmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttachmentPayload>
          }
          aggregate: {
            args: Prisma.AttachmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAttachment>
          }
          groupBy: {
            args: Prisma.AttachmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<AttachmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.AttachmentCountArgs<ExtArgs>
            result: $Utils.Optional<AttachmentCountAggregateOutputType> | number
          }
        }
      }
      Annex: {
        payload: Prisma.$AnnexPayload<ExtArgs>
        fields: Prisma.AnnexFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnnexFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnnexPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnnexFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnnexPayload>
          }
          findFirst: {
            args: Prisma.AnnexFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnnexPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnnexFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnnexPayload>
          }
          findMany: {
            args: Prisma.AnnexFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnnexPayload>[]
          }
          create: {
            args: Prisma.AnnexCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnnexPayload>
          }
          createMany: {
            args: Prisma.AnnexCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.AnnexDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnnexPayload>
          }
          update: {
            args: Prisma.AnnexUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnnexPayload>
          }
          deleteMany: {
            args: Prisma.AnnexDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnnexUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AnnexUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnnexPayload>
          }
          aggregate: {
            args: Prisma.AnnexAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnnex>
          }
          groupBy: {
            args: Prisma.AnnexGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnnexGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnnexCountArgs<ExtArgs>
            result: $Utils.Optional<AnnexCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    organization?: OrganizationOmit
    project?: ProjectOmit
    risk?: RiskOmit
    budget?: BudgetOmit
    cofinancing?: CofinancingOmit
    attachment?: AttachmentOmit
    annex?: AnnexOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type OrganizationCountOutputType
   */

  export type OrganizationCountOutputType = {
    projects: number
  }

  export type OrganizationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projects?: boolean | OrganizationCountOutputTypeCountProjectsArgs
  }

  // Custom InputTypes
  /**
   * OrganizationCountOutputType without action
   */
  export type OrganizationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationCountOutputType
     */
    select?: OrganizationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OrganizationCountOutputType without action
   */
  export type OrganizationCountOutputTypeCountProjectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectWhereInput
  }


  /**
   * Count Type ProjectCountOutputType
   */

  export type ProjectCountOutputType = {
    risks: number
    budgets: number
    cofinancings: number
    attachments: number
    annexes: number
  }

  export type ProjectCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    risks?: boolean | ProjectCountOutputTypeCountRisksArgs
    budgets?: boolean | ProjectCountOutputTypeCountBudgetsArgs
    cofinancings?: boolean | ProjectCountOutputTypeCountCofinancingsArgs
    attachments?: boolean | ProjectCountOutputTypeCountAttachmentsArgs
    annexes?: boolean | ProjectCountOutputTypeCountAnnexesArgs
  }

  // Custom InputTypes
  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectCountOutputType
     */
    select?: ProjectCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountRisksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RiskWhereInput
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountBudgetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BudgetWhereInput
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountCofinancingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CofinancingWhereInput
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountAttachmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AttachmentWhereInput
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountAnnexesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnnexWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    email: string | null
    password: string | null
    role: string | null
    createdAt: Date | null
    resetToken: string | null
    resetTokenExpiry: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    email: string | null
    password: string | null
    role: string | null
    createdAt: Date | null
    resetToken: string | null
    resetTokenExpiry: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    role: number
    createdAt: number
    resetToken: number
    resetTokenExpiry: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    createdAt?: true
    resetToken?: true
    resetTokenExpiry?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    createdAt?: true
    resetToken?: true
    resetTokenExpiry?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    createdAt?: true
    resetToken?: true
    resetTokenExpiry?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    email: string
    password: string
    role: string
    createdAt: Date
    resetToken: string | null
    resetTokenExpiry: Date | null
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
    resetToken?: boolean
    resetTokenExpiry?: boolean
    organization?: boolean | User$organizationArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>



  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
    resetToken?: boolean
    resetTokenExpiry?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "role" | "createdAt" | "resetToken" | "resetTokenExpiry", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | User$organizationArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      organization: Prisma.$OrganizationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      password: string
      role: string
      createdAt: Date
      resetToken: string | null
      resetTokenExpiry: Date | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    organization<T extends User$organizationArgs<ExtArgs> = {}>(args?: Subset<T, User$organizationArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly resetToken: FieldRef<"User", 'String'>
    readonly resetTokenExpiry: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.organization
   */
  export type User$organizationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    where?: OrganizationWhereInput
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Organization
   */

  export type AggregateOrganization = {
    _count: OrganizationCountAggregateOutputType | null
    _avg: OrganizationAvgAggregateOutputType | null
    _sum: OrganizationSumAggregateOutputType | null
    _min: OrganizationMinAggregateOutputType | null
    _max: OrganizationMaxAggregateOutputType | null
  }

  export type OrganizationAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    yearsExistence: number | null
  }

  export type OrganizationSumAggregateOutputType = {
    id: number | null
    userId: number | null
    yearsExistence: number | null
  }

  export type OrganizationMinAggregateOutputType = {
    id: number | null
    userId: number | null
    name: string | null
    location: string | null
    type: string | null
    otherTypeDescription: string | null
    isIndigenous: boolean | null
    isWomenGroup: boolean | null
    isYouthGroup: boolean | null
    isDisabledGroup: boolean | null
    yearsExistence: number | null
    objectiveActivities: string | null
    structureGovernance: string | null
    legalStatus: string | null
    previousExperience: string | null
    pmfParticipation: boolean | null
    pmfEngagementDesc: string | null
  }

  export type OrganizationMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    name: string | null
    location: string | null
    type: string | null
    otherTypeDescription: string | null
    isIndigenous: boolean | null
    isWomenGroup: boolean | null
    isYouthGroup: boolean | null
    isDisabledGroup: boolean | null
    yearsExistence: number | null
    objectiveActivities: string | null
    structureGovernance: string | null
    legalStatus: string | null
    previousExperience: string | null
    pmfParticipation: boolean | null
    pmfEngagementDesc: string | null
  }

  export type OrganizationCountAggregateOutputType = {
    id: number
    userId: number
    name: number
    location: number
    type: number
    otherTypeDescription: number
    isIndigenous: number
    isWomenGroup: number
    isYouthGroup: number
    isDisabledGroup: number
    yearsExistence: number
    objectiveActivities: number
    structureGovernance: number
    legalStatus: number
    previousExperience: number
    pmfParticipation: number
    pmfEngagementDesc: number
    _all: number
  }


  export type OrganizationAvgAggregateInputType = {
    id?: true
    userId?: true
    yearsExistence?: true
  }

  export type OrganizationSumAggregateInputType = {
    id?: true
    userId?: true
    yearsExistence?: true
  }

  export type OrganizationMinAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    location?: true
    type?: true
    otherTypeDescription?: true
    isIndigenous?: true
    isWomenGroup?: true
    isYouthGroup?: true
    isDisabledGroup?: true
    yearsExistence?: true
    objectiveActivities?: true
    structureGovernance?: true
    legalStatus?: true
    previousExperience?: true
    pmfParticipation?: true
    pmfEngagementDesc?: true
  }

  export type OrganizationMaxAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    location?: true
    type?: true
    otherTypeDescription?: true
    isIndigenous?: true
    isWomenGroup?: true
    isYouthGroup?: true
    isDisabledGroup?: true
    yearsExistence?: true
    objectiveActivities?: true
    structureGovernance?: true
    legalStatus?: true
    previousExperience?: true
    pmfParticipation?: true
    pmfEngagementDesc?: true
  }

  export type OrganizationCountAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    location?: true
    type?: true
    otherTypeDescription?: true
    isIndigenous?: true
    isWomenGroup?: true
    isYouthGroup?: true
    isDisabledGroup?: true
    yearsExistence?: true
    objectiveActivities?: true
    structureGovernance?: true
    legalStatus?: true
    previousExperience?: true
    pmfParticipation?: true
    pmfEngagementDesc?: true
    _all?: true
  }

  export type OrganizationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Organization to aggregate.
     */
    where?: OrganizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Organizations to fetch.
     */
    orderBy?: OrganizationOrderByWithRelationInput | OrganizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrganizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Organizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Organizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Organizations
    **/
    _count?: true | OrganizationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrganizationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrganizationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrganizationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrganizationMaxAggregateInputType
  }

  export type GetOrganizationAggregateType<T extends OrganizationAggregateArgs> = {
        [P in keyof T & keyof AggregateOrganization]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrganization[P]>
      : GetScalarType<T[P], AggregateOrganization[P]>
  }




  export type OrganizationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrganizationWhereInput
    orderBy?: OrganizationOrderByWithAggregationInput | OrganizationOrderByWithAggregationInput[]
    by: OrganizationScalarFieldEnum[] | OrganizationScalarFieldEnum
    having?: OrganizationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrganizationCountAggregateInputType | true
    _avg?: OrganizationAvgAggregateInputType
    _sum?: OrganizationSumAggregateInputType
    _min?: OrganizationMinAggregateInputType
    _max?: OrganizationMaxAggregateInputType
  }

  export type OrganizationGroupByOutputType = {
    id: number
    userId: number
    name: string
    location: string | null
    type: string
    otherTypeDescription: string | null
    isIndigenous: boolean
    isWomenGroup: boolean
    isYouthGroup: boolean
    isDisabledGroup: boolean
    yearsExistence: number | null
    objectiveActivities: string | null
    structureGovernance: string | null
    legalStatus: string | null
    previousExperience: string | null
    pmfParticipation: boolean
    pmfEngagementDesc: string | null
    _count: OrganizationCountAggregateOutputType | null
    _avg: OrganizationAvgAggregateOutputType | null
    _sum: OrganizationSumAggregateOutputType | null
    _min: OrganizationMinAggregateOutputType | null
    _max: OrganizationMaxAggregateOutputType | null
  }

  type GetOrganizationGroupByPayload<T extends OrganizationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrganizationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrganizationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrganizationGroupByOutputType[P]>
            : GetScalarType<T[P], OrganizationGroupByOutputType[P]>
        }
      >
    >


  export type OrganizationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    location?: boolean
    type?: boolean
    otherTypeDescription?: boolean
    isIndigenous?: boolean
    isWomenGroup?: boolean
    isYouthGroup?: boolean
    isDisabledGroup?: boolean
    yearsExistence?: boolean
    objectiveActivities?: boolean
    structureGovernance?: boolean
    legalStatus?: boolean
    previousExperience?: boolean
    pmfParticipation?: boolean
    pmfEngagementDesc?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    projects?: boolean | Organization$projectsArgs<ExtArgs>
    _count?: boolean | OrganizationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["organization"]>



  export type OrganizationSelectScalar = {
    id?: boolean
    userId?: boolean
    name?: boolean
    location?: boolean
    type?: boolean
    otherTypeDescription?: boolean
    isIndigenous?: boolean
    isWomenGroup?: boolean
    isYouthGroup?: boolean
    isDisabledGroup?: boolean
    yearsExistence?: boolean
    objectiveActivities?: boolean
    structureGovernance?: boolean
    legalStatus?: boolean
    previousExperience?: boolean
    pmfParticipation?: boolean
    pmfEngagementDesc?: boolean
  }

  export type OrganizationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "name" | "location" | "type" | "otherTypeDescription" | "isIndigenous" | "isWomenGroup" | "isYouthGroup" | "isDisabledGroup" | "yearsExistence" | "objectiveActivities" | "structureGovernance" | "legalStatus" | "previousExperience" | "pmfParticipation" | "pmfEngagementDesc", ExtArgs["result"]["organization"]>
  export type OrganizationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    projects?: boolean | Organization$projectsArgs<ExtArgs>
    _count?: boolean | OrganizationCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $OrganizationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Organization"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      projects: Prisma.$ProjectPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      name: string
      location: string | null
      type: string
      otherTypeDescription: string | null
      isIndigenous: boolean
      isWomenGroup: boolean
      isYouthGroup: boolean
      isDisabledGroup: boolean
      yearsExistence: number | null
      objectiveActivities: string | null
      structureGovernance: string | null
      legalStatus: string | null
      previousExperience: string | null
      pmfParticipation: boolean
      pmfEngagementDesc: string | null
    }, ExtArgs["result"]["organization"]>
    composites: {}
  }

  type OrganizationGetPayload<S extends boolean | null | undefined | OrganizationDefaultArgs> = $Result.GetResult<Prisma.$OrganizationPayload, S>

  type OrganizationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrganizationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrganizationCountAggregateInputType | true
    }

  export interface OrganizationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Organization'], meta: { name: 'Organization' } }
    /**
     * Find zero or one Organization that matches the filter.
     * @param {OrganizationFindUniqueArgs} args - Arguments to find a Organization
     * @example
     * // Get one Organization
     * const organization = await prisma.organization.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrganizationFindUniqueArgs>(args: SelectSubset<T, OrganizationFindUniqueArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Organization that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrganizationFindUniqueOrThrowArgs} args - Arguments to find a Organization
     * @example
     * // Get one Organization
     * const organization = await prisma.organization.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrganizationFindUniqueOrThrowArgs>(args: SelectSubset<T, OrganizationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Organization that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationFindFirstArgs} args - Arguments to find a Organization
     * @example
     * // Get one Organization
     * const organization = await prisma.organization.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrganizationFindFirstArgs>(args?: SelectSubset<T, OrganizationFindFirstArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Organization that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationFindFirstOrThrowArgs} args - Arguments to find a Organization
     * @example
     * // Get one Organization
     * const organization = await prisma.organization.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrganizationFindFirstOrThrowArgs>(args?: SelectSubset<T, OrganizationFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Organizations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Organizations
     * const organizations = await prisma.organization.findMany()
     * 
     * // Get first 10 Organizations
     * const organizations = await prisma.organization.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const organizationWithIdOnly = await prisma.organization.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrganizationFindManyArgs>(args?: SelectSubset<T, OrganizationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Organization.
     * @param {OrganizationCreateArgs} args - Arguments to create a Organization.
     * @example
     * // Create one Organization
     * const Organization = await prisma.organization.create({
     *   data: {
     *     // ... data to create a Organization
     *   }
     * })
     * 
     */
    create<T extends OrganizationCreateArgs>(args: SelectSubset<T, OrganizationCreateArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Organizations.
     * @param {OrganizationCreateManyArgs} args - Arguments to create many Organizations.
     * @example
     * // Create many Organizations
     * const organization = await prisma.organization.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrganizationCreateManyArgs>(args?: SelectSubset<T, OrganizationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Organization.
     * @param {OrganizationDeleteArgs} args - Arguments to delete one Organization.
     * @example
     * // Delete one Organization
     * const Organization = await prisma.organization.delete({
     *   where: {
     *     // ... filter to delete one Organization
     *   }
     * })
     * 
     */
    delete<T extends OrganizationDeleteArgs>(args: SelectSubset<T, OrganizationDeleteArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Organization.
     * @param {OrganizationUpdateArgs} args - Arguments to update one Organization.
     * @example
     * // Update one Organization
     * const organization = await prisma.organization.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrganizationUpdateArgs>(args: SelectSubset<T, OrganizationUpdateArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Organizations.
     * @param {OrganizationDeleteManyArgs} args - Arguments to filter Organizations to delete.
     * @example
     * // Delete a few Organizations
     * const { count } = await prisma.organization.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrganizationDeleteManyArgs>(args?: SelectSubset<T, OrganizationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Organizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Organizations
     * const organization = await prisma.organization.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrganizationUpdateManyArgs>(args: SelectSubset<T, OrganizationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Organization.
     * @param {OrganizationUpsertArgs} args - Arguments to update or create a Organization.
     * @example
     * // Update or create a Organization
     * const organization = await prisma.organization.upsert({
     *   create: {
     *     // ... data to create a Organization
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Organization we want to update
     *   }
     * })
     */
    upsert<T extends OrganizationUpsertArgs>(args: SelectSubset<T, OrganizationUpsertArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Organizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationCountArgs} args - Arguments to filter Organizations to count.
     * @example
     * // Count the number of Organizations
     * const count = await prisma.organization.count({
     *   where: {
     *     // ... the filter for the Organizations we want to count
     *   }
     * })
    **/
    count<T extends OrganizationCountArgs>(
      args?: Subset<T, OrganizationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrganizationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Organization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrganizationAggregateArgs>(args: Subset<T, OrganizationAggregateArgs>): Prisma.PrismaPromise<GetOrganizationAggregateType<T>>

    /**
     * Group by Organization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrganizationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrganizationGroupByArgs['orderBy'] }
        : { orderBy?: OrganizationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrganizationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrganizationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Organization model
   */
  readonly fields: OrganizationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Organization.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrganizationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    projects<T extends Organization$projectsArgs<ExtArgs> = {}>(args?: Subset<T, Organization$projectsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Organization model
   */
  interface OrganizationFieldRefs {
    readonly id: FieldRef<"Organization", 'Int'>
    readonly userId: FieldRef<"Organization", 'Int'>
    readonly name: FieldRef<"Organization", 'String'>
    readonly location: FieldRef<"Organization", 'String'>
    readonly type: FieldRef<"Organization", 'String'>
    readonly otherTypeDescription: FieldRef<"Organization", 'String'>
    readonly isIndigenous: FieldRef<"Organization", 'Boolean'>
    readonly isWomenGroup: FieldRef<"Organization", 'Boolean'>
    readonly isYouthGroup: FieldRef<"Organization", 'Boolean'>
    readonly isDisabledGroup: FieldRef<"Organization", 'Boolean'>
    readonly yearsExistence: FieldRef<"Organization", 'Int'>
    readonly objectiveActivities: FieldRef<"Organization", 'String'>
    readonly structureGovernance: FieldRef<"Organization", 'String'>
    readonly legalStatus: FieldRef<"Organization", 'String'>
    readonly previousExperience: FieldRef<"Organization", 'String'>
    readonly pmfParticipation: FieldRef<"Organization", 'Boolean'>
    readonly pmfEngagementDesc: FieldRef<"Organization", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Organization findUnique
   */
  export type OrganizationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organization to fetch.
     */
    where: OrganizationWhereUniqueInput
  }

  /**
   * Organization findUniqueOrThrow
   */
  export type OrganizationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organization to fetch.
     */
    where: OrganizationWhereUniqueInput
  }

  /**
   * Organization findFirst
   */
  export type OrganizationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organization to fetch.
     */
    where?: OrganizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Organizations to fetch.
     */
    orderBy?: OrganizationOrderByWithRelationInput | OrganizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Organizations.
     */
    cursor?: OrganizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Organizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Organizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Organizations.
     */
    distinct?: OrganizationScalarFieldEnum | OrganizationScalarFieldEnum[]
  }

  /**
   * Organization findFirstOrThrow
   */
  export type OrganizationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organization to fetch.
     */
    where?: OrganizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Organizations to fetch.
     */
    orderBy?: OrganizationOrderByWithRelationInput | OrganizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Organizations.
     */
    cursor?: OrganizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Organizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Organizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Organizations.
     */
    distinct?: OrganizationScalarFieldEnum | OrganizationScalarFieldEnum[]
  }

  /**
   * Organization findMany
   */
  export type OrganizationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organizations to fetch.
     */
    where?: OrganizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Organizations to fetch.
     */
    orderBy?: OrganizationOrderByWithRelationInput | OrganizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Organizations.
     */
    cursor?: OrganizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Organizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Organizations.
     */
    skip?: number
    distinct?: OrganizationScalarFieldEnum | OrganizationScalarFieldEnum[]
  }

  /**
   * Organization create
   */
  export type OrganizationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * The data needed to create a Organization.
     */
    data: XOR<OrganizationCreateInput, OrganizationUncheckedCreateInput>
  }

  /**
   * Organization createMany
   */
  export type OrganizationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Organizations.
     */
    data: OrganizationCreateManyInput | OrganizationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Organization update
   */
  export type OrganizationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * The data needed to update a Organization.
     */
    data: XOR<OrganizationUpdateInput, OrganizationUncheckedUpdateInput>
    /**
     * Choose, which Organization to update.
     */
    where: OrganizationWhereUniqueInput
  }

  /**
   * Organization updateMany
   */
  export type OrganizationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Organizations.
     */
    data: XOR<OrganizationUpdateManyMutationInput, OrganizationUncheckedUpdateManyInput>
    /**
     * Filter which Organizations to update
     */
    where?: OrganizationWhereInput
    /**
     * Limit how many Organizations to update.
     */
    limit?: number
  }

  /**
   * Organization upsert
   */
  export type OrganizationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * The filter to search for the Organization to update in case it exists.
     */
    where: OrganizationWhereUniqueInput
    /**
     * In case the Organization found by the `where` argument doesn't exist, create a new Organization with this data.
     */
    create: XOR<OrganizationCreateInput, OrganizationUncheckedCreateInput>
    /**
     * In case the Organization was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrganizationUpdateInput, OrganizationUncheckedUpdateInput>
  }

  /**
   * Organization delete
   */
  export type OrganizationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter which Organization to delete.
     */
    where: OrganizationWhereUniqueInput
  }

  /**
   * Organization deleteMany
   */
  export type OrganizationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Organizations to delete
     */
    where?: OrganizationWhereInput
    /**
     * Limit how many Organizations to delete.
     */
    limit?: number
  }

  /**
   * Organization.projects
   */
  export type Organization$projectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    where?: ProjectWhereInput
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    cursor?: ProjectWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Organization without action
   */
  export type OrganizationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
  }


  /**
   * Model Project
   */

  export type AggregateProject = {
    _count: ProjectCountAggregateOutputType | null
    _avg: ProjectAvgAggregateOutputType | null
    _sum: ProjectSumAggregateOutputType | null
    _min: ProjectMinAggregateOutputType | null
    _max: ProjectMaxAggregateOutputType | null
  }

  export type ProjectAvgAggregateOutputType = {
    id: number | null
    organizationId: number | null
    durationMonths: number | null
    fundingRequested: number | null
    meritScore: number | null
  }

  export type ProjectSumAggregateOutputType = {
    id: number | null
    organizationId: number | null
    durationMonths: number | null
    fundingRequested: number | null
    meritScore: number | null
  }

  export type ProjectMinAggregateOutputType = {
    id: number | null
    organizationId: number | null
    strategicInitiative: string | null
    interventionDomain: string | null
    durationMonths: number | null
    fundingRequested: number | null
    summary: string | null
    justification: string | null
    implementationPlan: string | null
    stakeholders: string | null
    inclusionDetails: string | null
    impactSustainability: string | null
    innovation: string | null
    knowledgeManagement: string | null
    status: string | null
    meritScore: number | null
    submittedAt: Date | null
  }

  export type ProjectMaxAggregateOutputType = {
    id: number | null
    organizationId: number | null
    strategicInitiative: string | null
    interventionDomain: string | null
    durationMonths: number | null
    fundingRequested: number | null
    summary: string | null
    justification: string | null
    implementationPlan: string | null
    stakeholders: string | null
    inclusionDetails: string | null
    impactSustainability: string | null
    innovation: string | null
    knowledgeManagement: string | null
    status: string | null
    meritScore: number | null
    submittedAt: Date | null
  }

  export type ProjectCountAggregateOutputType = {
    id: number
    organizationId: number
    strategicInitiative: number
    interventionDomain: number
    secondaryInitiatives: number
    secondaryDomains: number
    durationMonths: number
    fundingRequested: number
    summary: number
    justification: number
    objectives: number
    outcomes: number
    activities: number
    implementationPlan: number
    stakeholders: number
    inclusionDetails: number
    impactSustainability: number
    innovation: number
    knowledgeManagement: number
    status: number
    meritScore: number
    submittedAt: number
    _all: number
  }


  export type ProjectAvgAggregateInputType = {
    id?: true
    organizationId?: true
    durationMonths?: true
    fundingRequested?: true
    meritScore?: true
  }

  export type ProjectSumAggregateInputType = {
    id?: true
    organizationId?: true
    durationMonths?: true
    fundingRequested?: true
    meritScore?: true
  }

  export type ProjectMinAggregateInputType = {
    id?: true
    organizationId?: true
    strategicInitiative?: true
    interventionDomain?: true
    durationMonths?: true
    fundingRequested?: true
    summary?: true
    justification?: true
    implementationPlan?: true
    stakeholders?: true
    inclusionDetails?: true
    impactSustainability?: true
    innovation?: true
    knowledgeManagement?: true
    status?: true
    meritScore?: true
    submittedAt?: true
  }

  export type ProjectMaxAggregateInputType = {
    id?: true
    organizationId?: true
    strategicInitiative?: true
    interventionDomain?: true
    durationMonths?: true
    fundingRequested?: true
    summary?: true
    justification?: true
    implementationPlan?: true
    stakeholders?: true
    inclusionDetails?: true
    impactSustainability?: true
    innovation?: true
    knowledgeManagement?: true
    status?: true
    meritScore?: true
    submittedAt?: true
  }

  export type ProjectCountAggregateInputType = {
    id?: true
    organizationId?: true
    strategicInitiative?: true
    interventionDomain?: true
    secondaryInitiatives?: true
    secondaryDomains?: true
    durationMonths?: true
    fundingRequested?: true
    summary?: true
    justification?: true
    objectives?: true
    outcomes?: true
    activities?: true
    implementationPlan?: true
    stakeholders?: true
    inclusionDetails?: true
    impactSustainability?: true
    innovation?: true
    knowledgeManagement?: true
    status?: true
    meritScore?: true
    submittedAt?: true
    _all?: true
  }

  export type ProjectAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Project to aggregate.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Projects
    **/
    _count?: true | ProjectCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectMaxAggregateInputType
  }

  export type GetProjectAggregateType<T extends ProjectAggregateArgs> = {
        [P in keyof T & keyof AggregateProject]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProject[P]>
      : GetScalarType<T[P], AggregateProject[P]>
  }




  export type ProjectGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectWhereInput
    orderBy?: ProjectOrderByWithAggregationInput | ProjectOrderByWithAggregationInput[]
    by: ProjectScalarFieldEnum[] | ProjectScalarFieldEnum
    having?: ProjectScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectCountAggregateInputType | true
    _avg?: ProjectAvgAggregateInputType
    _sum?: ProjectSumAggregateInputType
    _min?: ProjectMinAggregateInputType
    _max?: ProjectMaxAggregateInputType
  }

  export type ProjectGroupByOutputType = {
    id: number
    organizationId: number
    strategicInitiative: string | null
    interventionDomain: string | null
    secondaryInitiatives: JsonValue | null
    secondaryDomains: JsonValue | null
    durationMonths: number | null
    fundingRequested: number | null
    summary: string | null
    justification: string | null
    objectives: JsonValue | null
    outcomes: JsonValue | null
    activities: JsonValue | null
    implementationPlan: string | null
    stakeholders: string | null
    inclusionDetails: string | null
    impactSustainability: string | null
    innovation: string | null
    knowledgeManagement: string | null
    status: string
    meritScore: number
    submittedAt: Date | null
    _count: ProjectCountAggregateOutputType | null
    _avg: ProjectAvgAggregateOutputType | null
    _sum: ProjectSumAggregateOutputType | null
    _min: ProjectMinAggregateOutputType | null
    _max: ProjectMaxAggregateOutputType | null
  }

  type GetProjectGroupByPayload<T extends ProjectGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectGroupByOutputType[P]>
        }
      >
    >


  export type ProjectSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    strategicInitiative?: boolean
    interventionDomain?: boolean
    secondaryInitiatives?: boolean
    secondaryDomains?: boolean
    durationMonths?: boolean
    fundingRequested?: boolean
    summary?: boolean
    justification?: boolean
    objectives?: boolean
    outcomes?: boolean
    activities?: boolean
    implementationPlan?: boolean
    stakeholders?: boolean
    inclusionDetails?: boolean
    impactSustainability?: boolean
    innovation?: boolean
    knowledgeManagement?: boolean
    status?: boolean
    meritScore?: boolean
    submittedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    risks?: boolean | Project$risksArgs<ExtArgs>
    budgets?: boolean | Project$budgetsArgs<ExtArgs>
    cofinancings?: boolean | Project$cofinancingsArgs<ExtArgs>
    attachments?: boolean | Project$attachmentsArgs<ExtArgs>
    annexes?: boolean | Project$annexesArgs<ExtArgs>
    _count?: boolean | ProjectCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["project"]>



  export type ProjectSelectScalar = {
    id?: boolean
    organizationId?: boolean
    strategicInitiative?: boolean
    interventionDomain?: boolean
    secondaryInitiatives?: boolean
    secondaryDomains?: boolean
    durationMonths?: boolean
    fundingRequested?: boolean
    summary?: boolean
    justification?: boolean
    objectives?: boolean
    outcomes?: boolean
    activities?: boolean
    implementationPlan?: boolean
    stakeholders?: boolean
    inclusionDetails?: boolean
    impactSustainability?: boolean
    innovation?: boolean
    knowledgeManagement?: boolean
    status?: boolean
    meritScore?: boolean
    submittedAt?: boolean
  }

  export type ProjectOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "organizationId" | "strategicInitiative" | "interventionDomain" | "secondaryInitiatives" | "secondaryDomains" | "durationMonths" | "fundingRequested" | "summary" | "justification" | "objectives" | "outcomes" | "activities" | "implementationPlan" | "stakeholders" | "inclusionDetails" | "impactSustainability" | "innovation" | "knowledgeManagement" | "status" | "meritScore" | "submittedAt", ExtArgs["result"]["project"]>
  export type ProjectInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    risks?: boolean | Project$risksArgs<ExtArgs>
    budgets?: boolean | Project$budgetsArgs<ExtArgs>
    cofinancings?: boolean | Project$cofinancingsArgs<ExtArgs>
    attachments?: boolean | Project$attachmentsArgs<ExtArgs>
    annexes?: boolean | Project$annexesArgs<ExtArgs>
    _count?: boolean | ProjectCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $ProjectPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Project"
    objects: {
      organization: Prisma.$OrganizationPayload<ExtArgs>
      risks: Prisma.$RiskPayload<ExtArgs>[]
      budgets: Prisma.$BudgetPayload<ExtArgs>[]
      cofinancings: Prisma.$CofinancingPayload<ExtArgs>[]
      attachments: Prisma.$AttachmentPayload<ExtArgs>[]
      annexes: Prisma.$AnnexPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      organizationId: number
      strategicInitiative: string | null
      interventionDomain: string | null
      secondaryInitiatives: Prisma.JsonValue | null
      secondaryDomains: Prisma.JsonValue | null
      durationMonths: number | null
      fundingRequested: number | null
      summary: string | null
      justification: string | null
      objectives: Prisma.JsonValue | null
      outcomes: Prisma.JsonValue | null
      activities: Prisma.JsonValue | null
      implementationPlan: string | null
      stakeholders: string | null
      inclusionDetails: string | null
      impactSustainability: string | null
      innovation: string | null
      knowledgeManagement: string | null
      status: string
      meritScore: number
      submittedAt: Date | null
    }, ExtArgs["result"]["project"]>
    composites: {}
  }

  type ProjectGetPayload<S extends boolean | null | undefined | ProjectDefaultArgs> = $Result.GetResult<Prisma.$ProjectPayload, S>

  type ProjectCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectCountAggregateInputType | true
    }

  export interface ProjectDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Project'], meta: { name: 'Project' } }
    /**
     * Find zero or one Project that matches the filter.
     * @param {ProjectFindUniqueArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectFindUniqueArgs>(args: SelectSubset<T, ProjectFindUniqueArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Project that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectFindUniqueOrThrowArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Project that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindFirstArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectFindFirstArgs>(args?: SelectSubset<T, ProjectFindFirstArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Project that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindFirstOrThrowArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Projects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Projects
     * const projects = await prisma.project.findMany()
     * 
     * // Get first 10 Projects
     * const projects = await prisma.project.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectWithIdOnly = await prisma.project.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectFindManyArgs>(args?: SelectSubset<T, ProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Project.
     * @param {ProjectCreateArgs} args - Arguments to create a Project.
     * @example
     * // Create one Project
     * const Project = await prisma.project.create({
     *   data: {
     *     // ... data to create a Project
     *   }
     * })
     * 
     */
    create<T extends ProjectCreateArgs>(args: SelectSubset<T, ProjectCreateArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Projects.
     * @param {ProjectCreateManyArgs} args - Arguments to create many Projects.
     * @example
     * // Create many Projects
     * const project = await prisma.project.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectCreateManyArgs>(args?: SelectSubset<T, ProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Project.
     * @param {ProjectDeleteArgs} args - Arguments to delete one Project.
     * @example
     * // Delete one Project
     * const Project = await prisma.project.delete({
     *   where: {
     *     // ... filter to delete one Project
     *   }
     * })
     * 
     */
    delete<T extends ProjectDeleteArgs>(args: SelectSubset<T, ProjectDeleteArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Project.
     * @param {ProjectUpdateArgs} args - Arguments to update one Project.
     * @example
     * // Update one Project
     * const project = await prisma.project.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectUpdateArgs>(args: SelectSubset<T, ProjectUpdateArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Projects.
     * @param {ProjectDeleteManyArgs} args - Arguments to filter Projects to delete.
     * @example
     * // Delete a few Projects
     * const { count } = await prisma.project.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectDeleteManyArgs>(args?: SelectSubset<T, ProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Projects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Projects
     * const project = await prisma.project.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectUpdateManyArgs>(args: SelectSubset<T, ProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Project.
     * @param {ProjectUpsertArgs} args - Arguments to update or create a Project.
     * @example
     * // Update or create a Project
     * const project = await prisma.project.upsert({
     *   create: {
     *     // ... data to create a Project
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Project we want to update
     *   }
     * })
     */
    upsert<T extends ProjectUpsertArgs>(args: SelectSubset<T, ProjectUpsertArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Projects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectCountArgs} args - Arguments to filter Projects to count.
     * @example
     * // Count the number of Projects
     * const count = await prisma.project.count({
     *   where: {
     *     // ... the filter for the Projects we want to count
     *   }
     * })
    **/
    count<T extends ProjectCountArgs>(
      args?: Subset<T, ProjectCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Project.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectAggregateArgs>(args: Subset<T, ProjectAggregateArgs>): Prisma.PrismaPromise<GetProjectAggregateType<T>>

    /**
     * Group by Project.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectGroupByArgs['orderBy'] }
        : { orderBy?: ProjectGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Project model
   */
  readonly fields: ProjectFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Project.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    organization<T extends OrganizationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrganizationDefaultArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    risks<T extends Project$risksArgs<ExtArgs> = {}>(args?: Subset<T, Project$risksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    budgets<T extends Project$budgetsArgs<ExtArgs> = {}>(args?: Subset<T, Project$budgetsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    cofinancings<T extends Project$cofinancingsArgs<ExtArgs> = {}>(args?: Subset<T, Project$cofinancingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    attachments<T extends Project$attachmentsArgs<ExtArgs> = {}>(args?: Subset<T, Project$attachmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    annexes<T extends Project$annexesArgs<ExtArgs> = {}>(args?: Subset<T, Project$annexesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Project model
   */
  interface ProjectFieldRefs {
    readonly id: FieldRef<"Project", 'Int'>
    readonly organizationId: FieldRef<"Project", 'Int'>
    readonly strategicInitiative: FieldRef<"Project", 'String'>
    readonly interventionDomain: FieldRef<"Project", 'String'>
    readonly secondaryInitiatives: FieldRef<"Project", 'Json'>
    readonly secondaryDomains: FieldRef<"Project", 'Json'>
    readonly durationMonths: FieldRef<"Project", 'Int'>
    readonly fundingRequested: FieldRef<"Project", 'Float'>
    readonly summary: FieldRef<"Project", 'String'>
    readonly justification: FieldRef<"Project", 'String'>
    readonly objectives: FieldRef<"Project", 'Json'>
    readonly outcomes: FieldRef<"Project", 'Json'>
    readonly activities: FieldRef<"Project", 'Json'>
    readonly implementationPlan: FieldRef<"Project", 'String'>
    readonly stakeholders: FieldRef<"Project", 'String'>
    readonly inclusionDetails: FieldRef<"Project", 'String'>
    readonly impactSustainability: FieldRef<"Project", 'String'>
    readonly innovation: FieldRef<"Project", 'String'>
    readonly knowledgeManagement: FieldRef<"Project", 'String'>
    readonly status: FieldRef<"Project", 'String'>
    readonly meritScore: FieldRef<"Project", 'Int'>
    readonly submittedAt: FieldRef<"Project", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Project findUnique
   */
  export type ProjectFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project findUniqueOrThrow
   */
  export type ProjectFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project findFirst
   */
  export type ProjectFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project findFirstOrThrow
   */
  export type ProjectFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project findMany
   */
  export type ProjectFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Projects to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project create
   */
  export type ProjectCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The data needed to create a Project.
     */
    data: XOR<ProjectCreateInput, ProjectUncheckedCreateInput>
  }

  /**
   * Project createMany
   */
  export type ProjectCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Projects.
     */
    data: ProjectCreateManyInput | ProjectCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Project update
   */
  export type ProjectUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The data needed to update a Project.
     */
    data: XOR<ProjectUpdateInput, ProjectUncheckedUpdateInput>
    /**
     * Choose, which Project to update.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project updateMany
   */
  export type ProjectUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Projects.
     */
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyInput>
    /**
     * Filter which Projects to update
     */
    where?: ProjectWhereInput
    /**
     * Limit how many Projects to update.
     */
    limit?: number
  }

  /**
   * Project upsert
   */
  export type ProjectUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The filter to search for the Project to update in case it exists.
     */
    where: ProjectWhereUniqueInput
    /**
     * In case the Project found by the `where` argument doesn't exist, create a new Project with this data.
     */
    create: XOR<ProjectCreateInput, ProjectUncheckedCreateInput>
    /**
     * In case the Project was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectUpdateInput, ProjectUncheckedUpdateInput>
  }

  /**
   * Project delete
   */
  export type ProjectDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter which Project to delete.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project deleteMany
   */
  export type ProjectDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Projects to delete
     */
    where?: ProjectWhereInput
    /**
     * Limit how many Projects to delete.
     */
    limit?: number
  }

  /**
   * Project.risks
   */
  export type Project$risksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    where?: RiskWhereInput
    orderBy?: RiskOrderByWithRelationInput | RiskOrderByWithRelationInput[]
    cursor?: RiskWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RiskScalarFieldEnum | RiskScalarFieldEnum[]
  }

  /**
   * Project.budgets
   */
  export type Project$budgetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    where?: BudgetWhereInput
    orderBy?: BudgetOrderByWithRelationInput | BudgetOrderByWithRelationInput[]
    cursor?: BudgetWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BudgetScalarFieldEnum | BudgetScalarFieldEnum[]
  }

  /**
   * Project.cofinancings
   */
  export type Project$cofinancingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    where?: CofinancingWhereInput
    orderBy?: CofinancingOrderByWithRelationInput | CofinancingOrderByWithRelationInput[]
    cursor?: CofinancingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CofinancingScalarFieldEnum | CofinancingScalarFieldEnum[]
  }

  /**
   * Project.attachments
   */
  export type Project$attachmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    where?: AttachmentWhereInput
    orderBy?: AttachmentOrderByWithRelationInput | AttachmentOrderByWithRelationInput[]
    cursor?: AttachmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AttachmentScalarFieldEnum | AttachmentScalarFieldEnum[]
  }

  /**
   * Project.annexes
   */
  export type Project$annexesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    where?: AnnexWhereInput
    orderBy?: AnnexOrderByWithRelationInput | AnnexOrderByWithRelationInput[]
    cursor?: AnnexWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnnexScalarFieldEnum | AnnexScalarFieldEnum[]
  }

  /**
   * Project without action
   */
  export type ProjectDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
  }


  /**
   * Model Risk
   */

  export type AggregateRisk = {
    _count: RiskCountAggregateOutputType | null
    _avg: RiskAvgAggregateOutputType | null
    _sum: RiskSumAggregateOutputType | null
    _min: RiskMinAggregateOutputType | null
    _max: RiskMaxAggregateOutputType | null
  }

  export type RiskAvgAggregateOutputType = {
    id: number | null
    projectId: number | null
  }

  export type RiskSumAggregateOutputType = {
    id: number | null
    projectId: number | null
  }

  export type RiskMinAggregateOutputType = {
    id: number | null
    projectId: number | null
    description: string | null
    mitigation: string | null
    riskType: string | null
  }

  export type RiskMaxAggregateOutputType = {
    id: number | null
    projectId: number | null
    description: string | null
    mitigation: string | null
    riskType: string | null
  }

  export type RiskCountAggregateOutputType = {
    id: number
    projectId: number
    description: number
    mitigation: number
    riskType: number
    _all: number
  }


  export type RiskAvgAggregateInputType = {
    id?: true
    projectId?: true
  }

  export type RiskSumAggregateInputType = {
    id?: true
    projectId?: true
  }

  export type RiskMinAggregateInputType = {
    id?: true
    projectId?: true
    description?: true
    mitigation?: true
    riskType?: true
  }

  export type RiskMaxAggregateInputType = {
    id?: true
    projectId?: true
    description?: true
    mitigation?: true
    riskType?: true
  }

  export type RiskCountAggregateInputType = {
    id?: true
    projectId?: true
    description?: true
    mitigation?: true
    riskType?: true
    _all?: true
  }

  export type RiskAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Risk to aggregate.
     */
    where?: RiskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Risks to fetch.
     */
    orderBy?: RiskOrderByWithRelationInput | RiskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RiskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Risks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Risks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Risks
    **/
    _count?: true | RiskCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RiskAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RiskSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RiskMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RiskMaxAggregateInputType
  }

  export type GetRiskAggregateType<T extends RiskAggregateArgs> = {
        [P in keyof T & keyof AggregateRisk]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRisk[P]>
      : GetScalarType<T[P], AggregateRisk[P]>
  }




  export type RiskGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RiskWhereInput
    orderBy?: RiskOrderByWithAggregationInput | RiskOrderByWithAggregationInput[]
    by: RiskScalarFieldEnum[] | RiskScalarFieldEnum
    having?: RiskScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RiskCountAggregateInputType | true
    _avg?: RiskAvgAggregateInputType
    _sum?: RiskSumAggregateInputType
    _min?: RiskMinAggregateInputType
    _max?: RiskMaxAggregateInputType
  }

  export type RiskGroupByOutputType = {
    id: number
    projectId: number
    description: string | null
    mitigation: string | null
    riskType: string | null
    _count: RiskCountAggregateOutputType | null
    _avg: RiskAvgAggregateOutputType | null
    _sum: RiskSumAggregateOutputType | null
    _min: RiskMinAggregateOutputType | null
    _max: RiskMaxAggregateOutputType | null
  }

  type GetRiskGroupByPayload<T extends RiskGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RiskGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RiskGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RiskGroupByOutputType[P]>
            : GetScalarType<T[P], RiskGroupByOutputType[P]>
        }
      >
    >


  export type RiskSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    description?: boolean
    mitigation?: boolean
    riskType?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["risk"]>



  export type RiskSelectScalar = {
    id?: boolean
    projectId?: boolean
    description?: boolean
    mitigation?: boolean
    riskType?: boolean
  }

  export type RiskOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "description" | "mitigation" | "riskType", ExtArgs["result"]["risk"]>
  export type RiskInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $RiskPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Risk"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      projectId: number
      description: string | null
      mitigation: string | null
      riskType: string | null
    }, ExtArgs["result"]["risk"]>
    composites: {}
  }

  type RiskGetPayload<S extends boolean | null | undefined | RiskDefaultArgs> = $Result.GetResult<Prisma.$RiskPayload, S>

  type RiskCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RiskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RiskCountAggregateInputType | true
    }

  export interface RiskDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Risk'], meta: { name: 'Risk' } }
    /**
     * Find zero or one Risk that matches the filter.
     * @param {RiskFindUniqueArgs} args - Arguments to find a Risk
     * @example
     * // Get one Risk
     * const risk = await prisma.risk.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RiskFindUniqueArgs>(args: SelectSubset<T, RiskFindUniqueArgs<ExtArgs>>): Prisma__RiskClient<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Risk that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RiskFindUniqueOrThrowArgs} args - Arguments to find a Risk
     * @example
     * // Get one Risk
     * const risk = await prisma.risk.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RiskFindUniqueOrThrowArgs>(args: SelectSubset<T, RiskFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RiskClient<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Risk that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RiskFindFirstArgs} args - Arguments to find a Risk
     * @example
     * // Get one Risk
     * const risk = await prisma.risk.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RiskFindFirstArgs>(args?: SelectSubset<T, RiskFindFirstArgs<ExtArgs>>): Prisma__RiskClient<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Risk that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RiskFindFirstOrThrowArgs} args - Arguments to find a Risk
     * @example
     * // Get one Risk
     * const risk = await prisma.risk.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RiskFindFirstOrThrowArgs>(args?: SelectSubset<T, RiskFindFirstOrThrowArgs<ExtArgs>>): Prisma__RiskClient<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Risks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RiskFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Risks
     * const risks = await prisma.risk.findMany()
     * 
     * // Get first 10 Risks
     * const risks = await prisma.risk.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const riskWithIdOnly = await prisma.risk.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RiskFindManyArgs>(args?: SelectSubset<T, RiskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Risk.
     * @param {RiskCreateArgs} args - Arguments to create a Risk.
     * @example
     * // Create one Risk
     * const Risk = await prisma.risk.create({
     *   data: {
     *     // ... data to create a Risk
     *   }
     * })
     * 
     */
    create<T extends RiskCreateArgs>(args: SelectSubset<T, RiskCreateArgs<ExtArgs>>): Prisma__RiskClient<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Risks.
     * @param {RiskCreateManyArgs} args - Arguments to create many Risks.
     * @example
     * // Create many Risks
     * const risk = await prisma.risk.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RiskCreateManyArgs>(args?: SelectSubset<T, RiskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Risk.
     * @param {RiskDeleteArgs} args - Arguments to delete one Risk.
     * @example
     * // Delete one Risk
     * const Risk = await prisma.risk.delete({
     *   where: {
     *     // ... filter to delete one Risk
     *   }
     * })
     * 
     */
    delete<T extends RiskDeleteArgs>(args: SelectSubset<T, RiskDeleteArgs<ExtArgs>>): Prisma__RiskClient<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Risk.
     * @param {RiskUpdateArgs} args - Arguments to update one Risk.
     * @example
     * // Update one Risk
     * const risk = await prisma.risk.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RiskUpdateArgs>(args: SelectSubset<T, RiskUpdateArgs<ExtArgs>>): Prisma__RiskClient<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Risks.
     * @param {RiskDeleteManyArgs} args - Arguments to filter Risks to delete.
     * @example
     * // Delete a few Risks
     * const { count } = await prisma.risk.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RiskDeleteManyArgs>(args?: SelectSubset<T, RiskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Risks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RiskUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Risks
     * const risk = await prisma.risk.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RiskUpdateManyArgs>(args: SelectSubset<T, RiskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Risk.
     * @param {RiskUpsertArgs} args - Arguments to update or create a Risk.
     * @example
     * // Update or create a Risk
     * const risk = await prisma.risk.upsert({
     *   create: {
     *     // ... data to create a Risk
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Risk we want to update
     *   }
     * })
     */
    upsert<T extends RiskUpsertArgs>(args: SelectSubset<T, RiskUpsertArgs<ExtArgs>>): Prisma__RiskClient<$Result.GetResult<Prisma.$RiskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Risks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RiskCountArgs} args - Arguments to filter Risks to count.
     * @example
     * // Count the number of Risks
     * const count = await prisma.risk.count({
     *   where: {
     *     // ... the filter for the Risks we want to count
     *   }
     * })
    **/
    count<T extends RiskCountArgs>(
      args?: Subset<T, RiskCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RiskCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Risk.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RiskAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RiskAggregateArgs>(args: Subset<T, RiskAggregateArgs>): Prisma.PrismaPromise<GetRiskAggregateType<T>>

    /**
     * Group by Risk.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RiskGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RiskGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RiskGroupByArgs['orderBy'] }
        : { orderBy?: RiskGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RiskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRiskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Risk model
   */
  readonly fields: RiskFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Risk.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RiskClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Risk model
   */
  interface RiskFieldRefs {
    readonly id: FieldRef<"Risk", 'Int'>
    readonly projectId: FieldRef<"Risk", 'Int'>
    readonly description: FieldRef<"Risk", 'String'>
    readonly mitigation: FieldRef<"Risk", 'String'>
    readonly riskType: FieldRef<"Risk", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Risk findUnique
   */
  export type RiskFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    /**
     * Filter, which Risk to fetch.
     */
    where: RiskWhereUniqueInput
  }

  /**
   * Risk findUniqueOrThrow
   */
  export type RiskFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    /**
     * Filter, which Risk to fetch.
     */
    where: RiskWhereUniqueInput
  }

  /**
   * Risk findFirst
   */
  export type RiskFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    /**
     * Filter, which Risk to fetch.
     */
    where?: RiskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Risks to fetch.
     */
    orderBy?: RiskOrderByWithRelationInput | RiskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Risks.
     */
    cursor?: RiskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Risks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Risks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Risks.
     */
    distinct?: RiskScalarFieldEnum | RiskScalarFieldEnum[]
  }

  /**
   * Risk findFirstOrThrow
   */
  export type RiskFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    /**
     * Filter, which Risk to fetch.
     */
    where?: RiskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Risks to fetch.
     */
    orderBy?: RiskOrderByWithRelationInput | RiskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Risks.
     */
    cursor?: RiskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Risks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Risks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Risks.
     */
    distinct?: RiskScalarFieldEnum | RiskScalarFieldEnum[]
  }

  /**
   * Risk findMany
   */
  export type RiskFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    /**
     * Filter, which Risks to fetch.
     */
    where?: RiskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Risks to fetch.
     */
    orderBy?: RiskOrderByWithRelationInput | RiskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Risks.
     */
    cursor?: RiskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Risks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Risks.
     */
    skip?: number
    distinct?: RiskScalarFieldEnum | RiskScalarFieldEnum[]
  }

  /**
   * Risk create
   */
  export type RiskCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    /**
     * The data needed to create a Risk.
     */
    data: XOR<RiskCreateInput, RiskUncheckedCreateInput>
  }

  /**
   * Risk createMany
   */
  export type RiskCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Risks.
     */
    data: RiskCreateManyInput | RiskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Risk update
   */
  export type RiskUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    /**
     * The data needed to update a Risk.
     */
    data: XOR<RiskUpdateInput, RiskUncheckedUpdateInput>
    /**
     * Choose, which Risk to update.
     */
    where: RiskWhereUniqueInput
  }

  /**
   * Risk updateMany
   */
  export type RiskUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Risks.
     */
    data: XOR<RiskUpdateManyMutationInput, RiskUncheckedUpdateManyInput>
    /**
     * Filter which Risks to update
     */
    where?: RiskWhereInput
    /**
     * Limit how many Risks to update.
     */
    limit?: number
  }

  /**
   * Risk upsert
   */
  export type RiskUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    /**
     * The filter to search for the Risk to update in case it exists.
     */
    where: RiskWhereUniqueInput
    /**
     * In case the Risk found by the `where` argument doesn't exist, create a new Risk with this data.
     */
    create: XOR<RiskCreateInput, RiskUncheckedCreateInput>
    /**
     * In case the Risk was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RiskUpdateInput, RiskUncheckedUpdateInput>
  }

  /**
   * Risk delete
   */
  export type RiskDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
    /**
     * Filter which Risk to delete.
     */
    where: RiskWhereUniqueInput
  }

  /**
   * Risk deleteMany
   */
  export type RiskDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Risks to delete
     */
    where?: RiskWhereInput
    /**
     * Limit how many Risks to delete.
     */
    limit?: number
  }

  /**
   * Risk without action
   */
  export type RiskDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Risk
     */
    select?: RiskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Risk
     */
    omit?: RiskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RiskInclude<ExtArgs> | null
  }


  /**
   * Model Budget
   */

  export type AggregateBudget = {
    _count: BudgetCountAggregateOutputType | null
    _avg: BudgetAvgAggregateOutputType | null
    _sum: BudgetSumAggregateOutputType | null
    _min: BudgetMinAggregateOutputType | null
    _max: BudgetMaxAggregateOutputType | null
  }

  export type BudgetAvgAggregateOutputType = {
    id: number | null
    projectId: number | null
    amountLocal: number | null
    amountUsd: number | null
  }

  export type BudgetSumAggregateOutputType = {
    id: number | null
    projectId: number | null
    amountLocal: number | null
    amountUsd: number | null
  }

  export type BudgetMinAggregateOutputType = {
    id: number | null
    projectId: number | null
    category: string | null
    amountLocal: number | null
    amountUsd: number | null
    period: string | null
  }

  export type BudgetMaxAggregateOutputType = {
    id: number | null
    projectId: number | null
    category: string | null
    amountLocal: number | null
    amountUsd: number | null
    period: string | null
  }

  export type BudgetCountAggregateOutputType = {
    id: number
    projectId: number
    category: number
    amountLocal: number
    amountUsd: number
    period: number
    _all: number
  }


  export type BudgetAvgAggregateInputType = {
    id?: true
    projectId?: true
    amountLocal?: true
    amountUsd?: true
  }

  export type BudgetSumAggregateInputType = {
    id?: true
    projectId?: true
    amountLocal?: true
    amountUsd?: true
  }

  export type BudgetMinAggregateInputType = {
    id?: true
    projectId?: true
    category?: true
    amountLocal?: true
    amountUsd?: true
    period?: true
  }

  export type BudgetMaxAggregateInputType = {
    id?: true
    projectId?: true
    category?: true
    amountLocal?: true
    amountUsd?: true
    period?: true
  }

  export type BudgetCountAggregateInputType = {
    id?: true
    projectId?: true
    category?: true
    amountLocal?: true
    amountUsd?: true
    period?: true
    _all?: true
  }

  export type BudgetAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Budget to aggregate.
     */
    where?: BudgetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Budgets to fetch.
     */
    orderBy?: BudgetOrderByWithRelationInput | BudgetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BudgetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Budgets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Budgets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Budgets
    **/
    _count?: true | BudgetCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BudgetAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BudgetSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BudgetMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BudgetMaxAggregateInputType
  }

  export type GetBudgetAggregateType<T extends BudgetAggregateArgs> = {
        [P in keyof T & keyof AggregateBudget]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBudget[P]>
      : GetScalarType<T[P], AggregateBudget[P]>
  }




  export type BudgetGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BudgetWhereInput
    orderBy?: BudgetOrderByWithAggregationInput | BudgetOrderByWithAggregationInput[]
    by: BudgetScalarFieldEnum[] | BudgetScalarFieldEnum
    having?: BudgetScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BudgetCountAggregateInputType | true
    _avg?: BudgetAvgAggregateInputType
    _sum?: BudgetSumAggregateInputType
    _min?: BudgetMinAggregateInputType
    _max?: BudgetMaxAggregateInputType
  }

  export type BudgetGroupByOutputType = {
    id: number
    projectId: number
    category: string | null
    amountLocal: number | null
    amountUsd: number | null
    period: string | null
    _count: BudgetCountAggregateOutputType | null
    _avg: BudgetAvgAggregateOutputType | null
    _sum: BudgetSumAggregateOutputType | null
    _min: BudgetMinAggregateOutputType | null
    _max: BudgetMaxAggregateOutputType | null
  }

  type GetBudgetGroupByPayload<T extends BudgetGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BudgetGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BudgetGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BudgetGroupByOutputType[P]>
            : GetScalarType<T[P], BudgetGroupByOutputType[P]>
        }
      >
    >


  export type BudgetSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    category?: boolean
    amountLocal?: boolean
    amountUsd?: boolean
    period?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["budget"]>



  export type BudgetSelectScalar = {
    id?: boolean
    projectId?: boolean
    category?: boolean
    amountLocal?: boolean
    amountUsd?: boolean
    period?: boolean
  }

  export type BudgetOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "category" | "amountLocal" | "amountUsd" | "period", ExtArgs["result"]["budget"]>
  export type BudgetInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $BudgetPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Budget"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      projectId: number
      category: string | null
      amountLocal: number | null
      amountUsd: number | null
      period: string | null
    }, ExtArgs["result"]["budget"]>
    composites: {}
  }

  type BudgetGetPayload<S extends boolean | null | undefined | BudgetDefaultArgs> = $Result.GetResult<Prisma.$BudgetPayload, S>

  type BudgetCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BudgetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BudgetCountAggregateInputType | true
    }

  export interface BudgetDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Budget'], meta: { name: 'Budget' } }
    /**
     * Find zero or one Budget that matches the filter.
     * @param {BudgetFindUniqueArgs} args - Arguments to find a Budget
     * @example
     * // Get one Budget
     * const budget = await prisma.budget.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BudgetFindUniqueArgs>(args: SelectSubset<T, BudgetFindUniqueArgs<ExtArgs>>): Prisma__BudgetClient<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Budget that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BudgetFindUniqueOrThrowArgs} args - Arguments to find a Budget
     * @example
     * // Get one Budget
     * const budget = await prisma.budget.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BudgetFindUniqueOrThrowArgs>(args: SelectSubset<T, BudgetFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BudgetClient<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Budget that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BudgetFindFirstArgs} args - Arguments to find a Budget
     * @example
     * // Get one Budget
     * const budget = await prisma.budget.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BudgetFindFirstArgs>(args?: SelectSubset<T, BudgetFindFirstArgs<ExtArgs>>): Prisma__BudgetClient<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Budget that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BudgetFindFirstOrThrowArgs} args - Arguments to find a Budget
     * @example
     * // Get one Budget
     * const budget = await prisma.budget.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BudgetFindFirstOrThrowArgs>(args?: SelectSubset<T, BudgetFindFirstOrThrowArgs<ExtArgs>>): Prisma__BudgetClient<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Budgets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BudgetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Budgets
     * const budgets = await prisma.budget.findMany()
     * 
     * // Get first 10 Budgets
     * const budgets = await prisma.budget.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const budgetWithIdOnly = await prisma.budget.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BudgetFindManyArgs>(args?: SelectSubset<T, BudgetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Budget.
     * @param {BudgetCreateArgs} args - Arguments to create a Budget.
     * @example
     * // Create one Budget
     * const Budget = await prisma.budget.create({
     *   data: {
     *     // ... data to create a Budget
     *   }
     * })
     * 
     */
    create<T extends BudgetCreateArgs>(args: SelectSubset<T, BudgetCreateArgs<ExtArgs>>): Prisma__BudgetClient<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Budgets.
     * @param {BudgetCreateManyArgs} args - Arguments to create many Budgets.
     * @example
     * // Create many Budgets
     * const budget = await prisma.budget.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BudgetCreateManyArgs>(args?: SelectSubset<T, BudgetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Budget.
     * @param {BudgetDeleteArgs} args - Arguments to delete one Budget.
     * @example
     * // Delete one Budget
     * const Budget = await prisma.budget.delete({
     *   where: {
     *     // ... filter to delete one Budget
     *   }
     * })
     * 
     */
    delete<T extends BudgetDeleteArgs>(args: SelectSubset<T, BudgetDeleteArgs<ExtArgs>>): Prisma__BudgetClient<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Budget.
     * @param {BudgetUpdateArgs} args - Arguments to update one Budget.
     * @example
     * // Update one Budget
     * const budget = await prisma.budget.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BudgetUpdateArgs>(args: SelectSubset<T, BudgetUpdateArgs<ExtArgs>>): Prisma__BudgetClient<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Budgets.
     * @param {BudgetDeleteManyArgs} args - Arguments to filter Budgets to delete.
     * @example
     * // Delete a few Budgets
     * const { count } = await prisma.budget.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BudgetDeleteManyArgs>(args?: SelectSubset<T, BudgetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Budgets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BudgetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Budgets
     * const budget = await prisma.budget.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BudgetUpdateManyArgs>(args: SelectSubset<T, BudgetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Budget.
     * @param {BudgetUpsertArgs} args - Arguments to update or create a Budget.
     * @example
     * // Update or create a Budget
     * const budget = await prisma.budget.upsert({
     *   create: {
     *     // ... data to create a Budget
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Budget we want to update
     *   }
     * })
     */
    upsert<T extends BudgetUpsertArgs>(args: SelectSubset<T, BudgetUpsertArgs<ExtArgs>>): Prisma__BudgetClient<$Result.GetResult<Prisma.$BudgetPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Budgets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BudgetCountArgs} args - Arguments to filter Budgets to count.
     * @example
     * // Count the number of Budgets
     * const count = await prisma.budget.count({
     *   where: {
     *     // ... the filter for the Budgets we want to count
     *   }
     * })
    **/
    count<T extends BudgetCountArgs>(
      args?: Subset<T, BudgetCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BudgetCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Budget.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BudgetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BudgetAggregateArgs>(args: Subset<T, BudgetAggregateArgs>): Prisma.PrismaPromise<GetBudgetAggregateType<T>>

    /**
     * Group by Budget.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BudgetGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BudgetGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BudgetGroupByArgs['orderBy'] }
        : { orderBy?: BudgetGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BudgetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBudgetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Budget model
   */
  readonly fields: BudgetFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Budget.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BudgetClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Budget model
   */
  interface BudgetFieldRefs {
    readonly id: FieldRef<"Budget", 'Int'>
    readonly projectId: FieldRef<"Budget", 'Int'>
    readonly category: FieldRef<"Budget", 'String'>
    readonly amountLocal: FieldRef<"Budget", 'Float'>
    readonly amountUsd: FieldRef<"Budget", 'Float'>
    readonly period: FieldRef<"Budget", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Budget findUnique
   */
  export type BudgetFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    /**
     * Filter, which Budget to fetch.
     */
    where: BudgetWhereUniqueInput
  }

  /**
   * Budget findUniqueOrThrow
   */
  export type BudgetFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    /**
     * Filter, which Budget to fetch.
     */
    where: BudgetWhereUniqueInput
  }

  /**
   * Budget findFirst
   */
  export type BudgetFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    /**
     * Filter, which Budget to fetch.
     */
    where?: BudgetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Budgets to fetch.
     */
    orderBy?: BudgetOrderByWithRelationInput | BudgetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Budgets.
     */
    cursor?: BudgetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Budgets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Budgets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Budgets.
     */
    distinct?: BudgetScalarFieldEnum | BudgetScalarFieldEnum[]
  }

  /**
   * Budget findFirstOrThrow
   */
  export type BudgetFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    /**
     * Filter, which Budget to fetch.
     */
    where?: BudgetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Budgets to fetch.
     */
    orderBy?: BudgetOrderByWithRelationInput | BudgetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Budgets.
     */
    cursor?: BudgetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Budgets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Budgets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Budgets.
     */
    distinct?: BudgetScalarFieldEnum | BudgetScalarFieldEnum[]
  }

  /**
   * Budget findMany
   */
  export type BudgetFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    /**
     * Filter, which Budgets to fetch.
     */
    where?: BudgetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Budgets to fetch.
     */
    orderBy?: BudgetOrderByWithRelationInput | BudgetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Budgets.
     */
    cursor?: BudgetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Budgets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Budgets.
     */
    skip?: number
    distinct?: BudgetScalarFieldEnum | BudgetScalarFieldEnum[]
  }

  /**
   * Budget create
   */
  export type BudgetCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    /**
     * The data needed to create a Budget.
     */
    data: XOR<BudgetCreateInput, BudgetUncheckedCreateInput>
  }

  /**
   * Budget createMany
   */
  export type BudgetCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Budgets.
     */
    data: BudgetCreateManyInput | BudgetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Budget update
   */
  export type BudgetUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    /**
     * The data needed to update a Budget.
     */
    data: XOR<BudgetUpdateInput, BudgetUncheckedUpdateInput>
    /**
     * Choose, which Budget to update.
     */
    where: BudgetWhereUniqueInput
  }

  /**
   * Budget updateMany
   */
  export type BudgetUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Budgets.
     */
    data: XOR<BudgetUpdateManyMutationInput, BudgetUncheckedUpdateManyInput>
    /**
     * Filter which Budgets to update
     */
    where?: BudgetWhereInput
    /**
     * Limit how many Budgets to update.
     */
    limit?: number
  }

  /**
   * Budget upsert
   */
  export type BudgetUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    /**
     * The filter to search for the Budget to update in case it exists.
     */
    where: BudgetWhereUniqueInput
    /**
     * In case the Budget found by the `where` argument doesn't exist, create a new Budget with this data.
     */
    create: XOR<BudgetCreateInput, BudgetUncheckedCreateInput>
    /**
     * In case the Budget was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BudgetUpdateInput, BudgetUncheckedUpdateInput>
  }

  /**
   * Budget delete
   */
  export type BudgetDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
    /**
     * Filter which Budget to delete.
     */
    where: BudgetWhereUniqueInput
  }

  /**
   * Budget deleteMany
   */
  export type BudgetDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Budgets to delete
     */
    where?: BudgetWhereInput
    /**
     * Limit how many Budgets to delete.
     */
    limit?: number
  }

  /**
   * Budget without action
   */
  export type BudgetDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Budget
     */
    select?: BudgetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Budget
     */
    omit?: BudgetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BudgetInclude<ExtArgs> | null
  }


  /**
   * Model Cofinancing
   */

  export type AggregateCofinancing = {
    _count: CofinancingCountAggregateOutputType | null
    _avg: CofinancingAvgAggregateOutputType | null
    _sum: CofinancingSumAggregateOutputType | null
    _min: CofinancingMinAggregateOutputType | null
    _max: CofinancingMaxAggregateOutputType | null
  }

  export type CofinancingAvgAggregateOutputType = {
    id: number | null
    projectId: number | null
    amount: number | null
  }

  export type CofinancingSumAggregateOutputType = {
    id: number | null
    projectId: number | null
    amount: number | null
  }

  export type CofinancingMinAggregateOutputType = {
    id: number | null
    projectId: number | null
    source: string | null
    nature: string | null
    amount: number | null
  }

  export type CofinancingMaxAggregateOutputType = {
    id: number | null
    projectId: number | null
    source: string | null
    nature: string | null
    amount: number | null
  }

  export type CofinancingCountAggregateOutputType = {
    id: number
    projectId: number
    source: number
    nature: number
    amount: number
    _all: number
  }


  export type CofinancingAvgAggregateInputType = {
    id?: true
    projectId?: true
    amount?: true
  }

  export type CofinancingSumAggregateInputType = {
    id?: true
    projectId?: true
    amount?: true
  }

  export type CofinancingMinAggregateInputType = {
    id?: true
    projectId?: true
    source?: true
    nature?: true
    amount?: true
  }

  export type CofinancingMaxAggregateInputType = {
    id?: true
    projectId?: true
    source?: true
    nature?: true
    amount?: true
  }

  export type CofinancingCountAggregateInputType = {
    id?: true
    projectId?: true
    source?: true
    nature?: true
    amount?: true
    _all?: true
  }

  export type CofinancingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cofinancing to aggregate.
     */
    where?: CofinancingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cofinancings to fetch.
     */
    orderBy?: CofinancingOrderByWithRelationInput | CofinancingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CofinancingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cofinancings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cofinancings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Cofinancings
    **/
    _count?: true | CofinancingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CofinancingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CofinancingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CofinancingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CofinancingMaxAggregateInputType
  }

  export type GetCofinancingAggregateType<T extends CofinancingAggregateArgs> = {
        [P in keyof T & keyof AggregateCofinancing]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCofinancing[P]>
      : GetScalarType<T[P], AggregateCofinancing[P]>
  }




  export type CofinancingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CofinancingWhereInput
    orderBy?: CofinancingOrderByWithAggregationInput | CofinancingOrderByWithAggregationInput[]
    by: CofinancingScalarFieldEnum[] | CofinancingScalarFieldEnum
    having?: CofinancingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CofinancingCountAggregateInputType | true
    _avg?: CofinancingAvgAggregateInputType
    _sum?: CofinancingSumAggregateInputType
    _min?: CofinancingMinAggregateInputType
    _max?: CofinancingMaxAggregateInputType
  }

  export type CofinancingGroupByOutputType = {
    id: number
    projectId: number
    source: string | null
    nature: string | null
    amount: number | null
    _count: CofinancingCountAggregateOutputType | null
    _avg: CofinancingAvgAggregateOutputType | null
    _sum: CofinancingSumAggregateOutputType | null
    _min: CofinancingMinAggregateOutputType | null
    _max: CofinancingMaxAggregateOutputType | null
  }

  type GetCofinancingGroupByPayload<T extends CofinancingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CofinancingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CofinancingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CofinancingGroupByOutputType[P]>
            : GetScalarType<T[P], CofinancingGroupByOutputType[P]>
        }
      >
    >


  export type CofinancingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    source?: boolean
    nature?: boolean
    amount?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cofinancing"]>



  export type CofinancingSelectScalar = {
    id?: boolean
    projectId?: boolean
    source?: boolean
    nature?: boolean
    amount?: boolean
  }

  export type CofinancingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "source" | "nature" | "amount", ExtArgs["result"]["cofinancing"]>
  export type CofinancingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $CofinancingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Cofinancing"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      projectId: number
      source: string | null
      nature: string | null
      amount: number | null
    }, ExtArgs["result"]["cofinancing"]>
    composites: {}
  }

  type CofinancingGetPayload<S extends boolean | null | undefined | CofinancingDefaultArgs> = $Result.GetResult<Prisma.$CofinancingPayload, S>

  type CofinancingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CofinancingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CofinancingCountAggregateInputType | true
    }

  export interface CofinancingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Cofinancing'], meta: { name: 'Cofinancing' } }
    /**
     * Find zero or one Cofinancing that matches the filter.
     * @param {CofinancingFindUniqueArgs} args - Arguments to find a Cofinancing
     * @example
     * // Get one Cofinancing
     * const cofinancing = await prisma.cofinancing.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CofinancingFindUniqueArgs>(args: SelectSubset<T, CofinancingFindUniqueArgs<ExtArgs>>): Prisma__CofinancingClient<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Cofinancing that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CofinancingFindUniqueOrThrowArgs} args - Arguments to find a Cofinancing
     * @example
     * // Get one Cofinancing
     * const cofinancing = await prisma.cofinancing.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CofinancingFindUniqueOrThrowArgs>(args: SelectSubset<T, CofinancingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CofinancingClient<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Cofinancing that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CofinancingFindFirstArgs} args - Arguments to find a Cofinancing
     * @example
     * // Get one Cofinancing
     * const cofinancing = await prisma.cofinancing.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CofinancingFindFirstArgs>(args?: SelectSubset<T, CofinancingFindFirstArgs<ExtArgs>>): Prisma__CofinancingClient<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Cofinancing that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CofinancingFindFirstOrThrowArgs} args - Arguments to find a Cofinancing
     * @example
     * // Get one Cofinancing
     * const cofinancing = await prisma.cofinancing.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CofinancingFindFirstOrThrowArgs>(args?: SelectSubset<T, CofinancingFindFirstOrThrowArgs<ExtArgs>>): Prisma__CofinancingClient<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Cofinancings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CofinancingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Cofinancings
     * const cofinancings = await prisma.cofinancing.findMany()
     * 
     * // Get first 10 Cofinancings
     * const cofinancings = await prisma.cofinancing.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cofinancingWithIdOnly = await prisma.cofinancing.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CofinancingFindManyArgs>(args?: SelectSubset<T, CofinancingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Cofinancing.
     * @param {CofinancingCreateArgs} args - Arguments to create a Cofinancing.
     * @example
     * // Create one Cofinancing
     * const Cofinancing = await prisma.cofinancing.create({
     *   data: {
     *     // ... data to create a Cofinancing
     *   }
     * })
     * 
     */
    create<T extends CofinancingCreateArgs>(args: SelectSubset<T, CofinancingCreateArgs<ExtArgs>>): Prisma__CofinancingClient<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Cofinancings.
     * @param {CofinancingCreateManyArgs} args - Arguments to create many Cofinancings.
     * @example
     * // Create many Cofinancings
     * const cofinancing = await prisma.cofinancing.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CofinancingCreateManyArgs>(args?: SelectSubset<T, CofinancingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Cofinancing.
     * @param {CofinancingDeleteArgs} args - Arguments to delete one Cofinancing.
     * @example
     * // Delete one Cofinancing
     * const Cofinancing = await prisma.cofinancing.delete({
     *   where: {
     *     // ... filter to delete one Cofinancing
     *   }
     * })
     * 
     */
    delete<T extends CofinancingDeleteArgs>(args: SelectSubset<T, CofinancingDeleteArgs<ExtArgs>>): Prisma__CofinancingClient<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Cofinancing.
     * @param {CofinancingUpdateArgs} args - Arguments to update one Cofinancing.
     * @example
     * // Update one Cofinancing
     * const cofinancing = await prisma.cofinancing.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CofinancingUpdateArgs>(args: SelectSubset<T, CofinancingUpdateArgs<ExtArgs>>): Prisma__CofinancingClient<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Cofinancings.
     * @param {CofinancingDeleteManyArgs} args - Arguments to filter Cofinancings to delete.
     * @example
     * // Delete a few Cofinancings
     * const { count } = await prisma.cofinancing.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CofinancingDeleteManyArgs>(args?: SelectSubset<T, CofinancingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Cofinancings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CofinancingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Cofinancings
     * const cofinancing = await prisma.cofinancing.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CofinancingUpdateManyArgs>(args: SelectSubset<T, CofinancingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Cofinancing.
     * @param {CofinancingUpsertArgs} args - Arguments to update or create a Cofinancing.
     * @example
     * // Update or create a Cofinancing
     * const cofinancing = await prisma.cofinancing.upsert({
     *   create: {
     *     // ... data to create a Cofinancing
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Cofinancing we want to update
     *   }
     * })
     */
    upsert<T extends CofinancingUpsertArgs>(args: SelectSubset<T, CofinancingUpsertArgs<ExtArgs>>): Prisma__CofinancingClient<$Result.GetResult<Prisma.$CofinancingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Cofinancings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CofinancingCountArgs} args - Arguments to filter Cofinancings to count.
     * @example
     * // Count the number of Cofinancings
     * const count = await prisma.cofinancing.count({
     *   where: {
     *     // ... the filter for the Cofinancings we want to count
     *   }
     * })
    **/
    count<T extends CofinancingCountArgs>(
      args?: Subset<T, CofinancingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CofinancingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Cofinancing.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CofinancingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CofinancingAggregateArgs>(args: Subset<T, CofinancingAggregateArgs>): Prisma.PrismaPromise<GetCofinancingAggregateType<T>>

    /**
     * Group by Cofinancing.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CofinancingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CofinancingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CofinancingGroupByArgs['orderBy'] }
        : { orderBy?: CofinancingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CofinancingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCofinancingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Cofinancing model
   */
  readonly fields: CofinancingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Cofinancing.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CofinancingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Cofinancing model
   */
  interface CofinancingFieldRefs {
    readonly id: FieldRef<"Cofinancing", 'Int'>
    readonly projectId: FieldRef<"Cofinancing", 'Int'>
    readonly source: FieldRef<"Cofinancing", 'String'>
    readonly nature: FieldRef<"Cofinancing", 'String'>
    readonly amount: FieldRef<"Cofinancing", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * Cofinancing findUnique
   */
  export type CofinancingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    /**
     * Filter, which Cofinancing to fetch.
     */
    where: CofinancingWhereUniqueInput
  }

  /**
   * Cofinancing findUniqueOrThrow
   */
  export type CofinancingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    /**
     * Filter, which Cofinancing to fetch.
     */
    where: CofinancingWhereUniqueInput
  }

  /**
   * Cofinancing findFirst
   */
  export type CofinancingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    /**
     * Filter, which Cofinancing to fetch.
     */
    where?: CofinancingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cofinancings to fetch.
     */
    orderBy?: CofinancingOrderByWithRelationInput | CofinancingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cofinancings.
     */
    cursor?: CofinancingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cofinancings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cofinancings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cofinancings.
     */
    distinct?: CofinancingScalarFieldEnum | CofinancingScalarFieldEnum[]
  }

  /**
   * Cofinancing findFirstOrThrow
   */
  export type CofinancingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    /**
     * Filter, which Cofinancing to fetch.
     */
    where?: CofinancingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cofinancings to fetch.
     */
    orderBy?: CofinancingOrderByWithRelationInput | CofinancingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cofinancings.
     */
    cursor?: CofinancingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cofinancings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cofinancings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cofinancings.
     */
    distinct?: CofinancingScalarFieldEnum | CofinancingScalarFieldEnum[]
  }

  /**
   * Cofinancing findMany
   */
  export type CofinancingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    /**
     * Filter, which Cofinancings to fetch.
     */
    where?: CofinancingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cofinancings to fetch.
     */
    orderBy?: CofinancingOrderByWithRelationInput | CofinancingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Cofinancings.
     */
    cursor?: CofinancingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cofinancings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cofinancings.
     */
    skip?: number
    distinct?: CofinancingScalarFieldEnum | CofinancingScalarFieldEnum[]
  }

  /**
   * Cofinancing create
   */
  export type CofinancingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    /**
     * The data needed to create a Cofinancing.
     */
    data: XOR<CofinancingCreateInput, CofinancingUncheckedCreateInput>
  }

  /**
   * Cofinancing createMany
   */
  export type CofinancingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Cofinancings.
     */
    data: CofinancingCreateManyInput | CofinancingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cofinancing update
   */
  export type CofinancingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    /**
     * The data needed to update a Cofinancing.
     */
    data: XOR<CofinancingUpdateInput, CofinancingUncheckedUpdateInput>
    /**
     * Choose, which Cofinancing to update.
     */
    where: CofinancingWhereUniqueInput
  }

  /**
   * Cofinancing updateMany
   */
  export type CofinancingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Cofinancings.
     */
    data: XOR<CofinancingUpdateManyMutationInput, CofinancingUncheckedUpdateManyInput>
    /**
     * Filter which Cofinancings to update
     */
    where?: CofinancingWhereInput
    /**
     * Limit how many Cofinancings to update.
     */
    limit?: number
  }

  /**
   * Cofinancing upsert
   */
  export type CofinancingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    /**
     * The filter to search for the Cofinancing to update in case it exists.
     */
    where: CofinancingWhereUniqueInput
    /**
     * In case the Cofinancing found by the `where` argument doesn't exist, create a new Cofinancing with this data.
     */
    create: XOR<CofinancingCreateInput, CofinancingUncheckedCreateInput>
    /**
     * In case the Cofinancing was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CofinancingUpdateInput, CofinancingUncheckedUpdateInput>
  }

  /**
   * Cofinancing delete
   */
  export type CofinancingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
    /**
     * Filter which Cofinancing to delete.
     */
    where: CofinancingWhereUniqueInput
  }

  /**
   * Cofinancing deleteMany
   */
  export type CofinancingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cofinancings to delete
     */
    where?: CofinancingWhereInput
    /**
     * Limit how many Cofinancings to delete.
     */
    limit?: number
  }

  /**
   * Cofinancing without action
   */
  export type CofinancingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cofinancing
     */
    select?: CofinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cofinancing
     */
    omit?: CofinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CofinancingInclude<ExtArgs> | null
  }


  /**
   * Model Attachment
   */

  export type AggregateAttachment = {
    _count: AttachmentCountAggregateOutputType | null
    _avg: AttachmentAvgAggregateOutputType | null
    _sum: AttachmentSumAggregateOutputType | null
    _min: AttachmentMinAggregateOutputType | null
    _max: AttachmentMaxAggregateOutputType | null
  }

  export type AttachmentAvgAggregateOutputType = {
    id: number | null
    projectId: number | null
  }

  export type AttachmentSumAggregateOutputType = {
    id: number | null
    projectId: number | null
  }

  export type AttachmentMinAggregateOutputType = {
    id: number | null
    projectId: number | null
    fileName: string | null
    filePath: string | null
    type: string | null
    uploadedAt: Date | null
  }

  export type AttachmentMaxAggregateOutputType = {
    id: number | null
    projectId: number | null
    fileName: string | null
    filePath: string | null
    type: string | null
    uploadedAt: Date | null
  }

  export type AttachmentCountAggregateOutputType = {
    id: number
    projectId: number
    fileName: number
    filePath: number
    type: number
    uploadedAt: number
    _all: number
  }


  export type AttachmentAvgAggregateInputType = {
    id?: true
    projectId?: true
  }

  export type AttachmentSumAggregateInputType = {
    id?: true
    projectId?: true
  }

  export type AttachmentMinAggregateInputType = {
    id?: true
    projectId?: true
    fileName?: true
    filePath?: true
    type?: true
    uploadedAt?: true
  }

  export type AttachmentMaxAggregateInputType = {
    id?: true
    projectId?: true
    fileName?: true
    filePath?: true
    type?: true
    uploadedAt?: true
  }

  export type AttachmentCountAggregateInputType = {
    id?: true
    projectId?: true
    fileName?: true
    filePath?: true
    type?: true
    uploadedAt?: true
    _all?: true
  }

  export type AttachmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Attachment to aggregate.
     */
    where?: AttachmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attachments to fetch.
     */
    orderBy?: AttachmentOrderByWithRelationInput | AttachmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AttachmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attachments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attachments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Attachments
    **/
    _count?: true | AttachmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AttachmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AttachmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AttachmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AttachmentMaxAggregateInputType
  }

  export type GetAttachmentAggregateType<T extends AttachmentAggregateArgs> = {
        [P in keyof T & keyof AggregateAttachment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAttachment[P]>
      : GetScalarType<T[P], AggregateAttachment[P]>
  }




  export type AttachmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AttachmentWhereInput
    orderBy?: AttachmentOrderByWithAggregationInput | AttachmentOrderByWithAggregationInput[]
    by: AttachmentScalarFieldEnum[] | AttachmentScalarFieldEnum
    having?: AttachmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AttachmentCountAggregateInputType | true
    _avg?: AttachmentAvgAggregateInputType
    _sum?: AttachmentSumAggregateInputType
    _min?: AttachmentMinAggregateInputType
    _max?: AttachmentMaxAggregateInputType
  }

  export type AttachmentGroupByOutputType = {
    id: number
    projectId: number
    fileName: string | null
    filePath: string | null
    type: string | null
    uploadedAt: Date
    _count: AttachmentCountAggregateOutputType | null
    _avg: AttachmentAvgAggregateOutputType | null
    _sum: AttachmentSumAggregateOutputType | null
    _min: AttachmentMinAggregateOutputType | null
    _max: AttachmentMaxAggregateOutputType | null
  }

  type GetAttachmentGroupByPayload<T extends AttachmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AttachmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AttachmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AttachmentGroupByOutputType[P]>
            : GetScalarType<T[P], AttachmentGroupByOutputType[P]>
        }
      >
    >


  export type AttachmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    fileName?: boolean
    filePath?: boolean
    type?: boolean
    uploadedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["attachment"]>



  export type AttachmentSelectScalar = {
    id?: boolean
    projectId?: boolean
    fileName?: boolean
    filePath?: boolean
    type?: boolean
    uploadedAt?: boolean
  }

  export type AttachmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "fileName" | "filePath" | "type" | "uploadedAt", ExtArgs["result"]["attachment"]>
  export type AttachmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $AttachmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Attachment"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      projectId: number
      fileName: string | null
      filePath: string | null
      type: string | null
      uploadedAt: Date
    }, ExtArgs["result"]["attachment"]>
    composites: {}
  }

  type AttachmentGetPayload<S extends boolean | null | undefined | AttachmentDefaultArgs> = $Result.GetResult<Prisma.$AttachmentPayload, S>

  type AttachmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AttachmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AttachmentCountAggregateInputType | true
    }

  export interface AttachmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Attachment'], meta: { name: 'Attachment' } }
    /**
     * Find zero or one Attachment that matches the filter.
     * @param {AttachmentFindUniqueArgs} args - Arguments to find a Attachment
     * @example
     * // Get one Attachment
     * const attachment = await prisma.attachment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AttachmentFindUniqueArgs>(args: SelectSubset<T, AttachmentFindUniqueArgs<ExtArgs>>): Prisma__AttachmentClient<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Attachment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AttachmentFindUniqueOrThrowArgs} args - Arguments to find a Attachment
     * @example
     * // Get one Attachment
     * const attachment = await prisma.attachment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AttachmentFindUniqueOrThrowArgs>(args: SelectSubset<T, AttachmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AttachmentClient<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Attachment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttachmentFindFirstArgs} args - Arguments to find a Attachment
     * @example
     * // Get one Attachment
     * const attachment = await prisma.attachment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AttachmentFindFirstArgs>(args?: SelectSubset<T, AttachmentFindFirstArgs<ExtArgs>>): Prisma__AttachmentClient<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Attachment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttachmentFindFirstOrThrowArgs} args - Arguments to find a Attachment
     * @example
     * // Get one Attachment
     * const attachment = await prisma.attachment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AttachmentFindFirstOrThrowArgs>(args?: SelectSubset<T, AttachmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__AttachmentClient<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Attachments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttachmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Attachments
     * const attachments = await prisma.attachment.findMany()
     * 
     * // Get first 10 Attachments
     * const attachments = await prisma.attachment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const attachmentWithIdOnly = await prisma.attachment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AttachmentFindManyArgs>(args?: SelectSubset<T, AttachmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Attachment.
     * @param {AttachmentCreateArgs} args - Arguments to create a Attachment.
     * @example
     * // Create one Attachment
     * const Attachment = await prisma.attachment.create({
     *   data: {
     *     // ... data to create a Attachment
     *   }
     * })
     * 
     */
    create<T extends AttachmentCreateArgs>(args: SelectSubset<T, AttachmentCreateArgs<ExtArgs>>): Prisma__AttachmentClient<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Attachments.
     * @param {AttachmentCreateManyArgs} args - Arguments to create many Attachments.
     * @example
     * // Create many Attachments
     * const attachment = await prisma.attachment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AttachmentCreateManyArgs>(args?: SelectSubset<T, AttachmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Attachment.
     * @param {AttachmentDeleteArgs} args - Arguments to delete one Attachment.
     * @example
     * // Delete one Attachment
     * const Attachment = await prisma.attachment.delete({
     *   where: {
     *     // ... filter to delete one Attachment
     *   }
     * })
     * 
     */
    delete<T extends AttachmentDeleteArgs>(args: SelectSubset<T, AttachmentDeleteArgs<ExtArgs>>): Prisma__AttachmentClient<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Attachment.
     * @param {AttachmentUpdateArgs} args - Arguments to update one Attachment.
     * @example
     * // Update one Attachment
     * const attachment = await prisma.attachment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AttachmentUpdateArgs>(args: SelectSubset<T, AttachmentUpdateArgs<ExtArgs>>): Prisma__AttachmentClient<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Attachments.
     * @param {AttachmentDeleteManyArgs} args - Arguments to filter Attachments to delete.
     * @example
     * // Delete a few Attachments
     * const { count } = await prisma.attachment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AttachmentDeleteManyArgs>(args?: SelectSubset<T, AttachmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Attachments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttachmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Attachments
     * const attachment = await prisma.attachment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AttachmentUpdateManyArgs>(args: SelectSubset<T, AttachmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Attachment.
     * @param {AttachmentUpsertArgs} args - Arguments to update or create a Attachment.
     * @example
     * // Update or create a Attachment
     * const attachment = await prisma.attachment.upsert({
     *   create: {
     *     // ... data to create a Attachment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Attachment we want to update
     *   }
     * })
     */
    upsert<T extends AttachmentUpsertArgs>(args: SelectSubset<T, AttachmentUpsertArgs<ExtArgs>>): Prisma__AttachmentClient<$Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Attachments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttachmentCountArgs} args - Arguments to filter Attachments to count.
     * @example
     * // Count the number of Attachments
     * const count = await prisma.attachment.count({
     *   where: {
     *     // ... the filter for the Attachments we want to count
     *   }
     * })
    **/
    count<T extends AttachmentCountArgs>(
      args?: Subset<T, AttachmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AttachmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Attachment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttachmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AttachmentAggregateArgs>(args: Subset<T, AttachmentAggregateArgs>): Prisma.PrismaPromise<GetAttachmentAggregateType<T>>

    /**
     * Group by Attachment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttachmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AttachmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AttachmentGroupByArgs['orderBy'] }
        : { orderBy?: AttachmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AttachmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttachmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Attachment model
   */
  readonly fields: AttachmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Attachment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AttachmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Attachment model
   */
  interface AttachmentFieldRefs {
    readonly id: FieldRef<"Attachment", 'Int'>
    readonly projectId: FieldRef<"Attachment", 'Int'>
    readonly fileName: FieldRef<"Attachment", 'String'>
    readonly filePath: FieldRef<"Attachment", 'String'>
    readonly type: FieldRef<"Attachment", 'String'>
    readonly uploadedAt: FieldRef<"Attachment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Attachment findUnique
   */
  export type AttachmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    /**
     * Filter, which Attachment to fetch.
     */
    where: AttachmentWhereUniqueInput
  }

  /**
   * Attachment findUniqueOrThrow
   */
  export type AttachmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    /**
     * Filter, which Attachment to fetch.
     */
    where: AttachmentWhereUniqueInput
  }

  /**
   * Attachment findFirst
   */
  export type AttachmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    /**
     * Filter, which Attachment to fetch.
     */
    where?: AttachmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attachments to fetch.
     */
    orderBy?: AttachmentOrderByWithRelationInput | AttachmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Attachments.
     */
    cursor?: AttachmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attachments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attachments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Attachments.
     */
    distinct?: AttachmentScalarFieldEnum | AttachmentScalarFieldEnum[]
  }

  /**
   * Attachment findFirstOrThrow
   */
  export type AttachmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    /**
     * Filter, which Attachment to fetch.
     */
    where?: AttachmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attachments to fetch.
     */
    orderBy?: AttachmentOrderByWithRelationInput | AttachmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Attachments.
     */
    cursor?: AttachmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attachments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attachments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Attachments.
     */
    distinct?: AttachmentScalarFieldEnum | AttachmentScalarFieldEnum[]
  }

  /**
   * Attachment findMany
   */
  export type AttachmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    /**
     * Filter, which Attachments to fetch.
     */
    where?: AttachmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attachments to fetch.
     */
    orderBy?: AttachmentOrderByWithRelationInput | AttachmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Attachments.
     */
    cursor?: AttachmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attachments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attachments.
     */
    skip?: number
    distinct?: AttachmentScalarFieldEnum | AttachmentScalarFieldEnum[]
  }

  /**
   * Attachment create
   */
  export type AttachmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    /**
     * The data needed to create a Attachment.
     */
    data: XOR<AttachmentCreateInput, AttachmentUncheckedCreateInput>
  }

  /**
   * Attachment createMany
   */
  export type AttachmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Attachments.
     */
    data: AttachmentCreateManyInput | AttachmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Attachment update
   */
  export type AttachmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    /**
     * The data needed to update a Attachment.
     */
    data: XOR<AttachmentUpdateInput, AttachmentUncheckedUpdateInput>
    /**
     * Choose, which Attachment to update.
     */
    where: AttachmentWhereUniqueInput
  }

  /**
   * Attachment updateMany
   */
  export type AttachmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Attachments.
     */
    data: XOR<AttachmentUpdateManyMutationInput, AttachmentUncheckedUpdateManyInput>
    /**
     * Filter which Attachments to update
     */
    where?: AttachmentWhereInput
    /**
     * Limit how many Attachments to update.
     */
    limit?: number
  }

  /**
   * Attachment upsert
   */
  export type AttachmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    /**
     * The filter to search for the Attachment to update in case it exists.
     */
    where: AttachmentWhereUniqueInput
    /**
     * In case the Attachment found by the `where` argument doesn't exist, create a new Attachment with this data.
     */
    create: XOR<AttachmentCreateInput, AttachmentUncheckedCreateInput>
    /**
     * In case the Attachment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AttachmentUpdateInput, AttachmentUncheckedUpdateInput>
  }

  /**
   * Attachment delete
   */
  export type AttachmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
    /**
     * Filter which Attachment to delete.
     */
    where: AttachmentWhereUniqueInput
  }

  /**
   * Attachment deleteMany
   */
  export type AttachmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Attachments to delete
     */
    where?: AttachmentWhereInput
    /**
     * Limit how many Attachments to delete.
     */
    limit?: number
  }

  /**
   * Attachment without action
   */
  export type AttachmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: AttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Attachment
     */
    omit?: AttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttachmentInclude<ExtArgs> | null
  }


  /**
   * Model Annex
   */

  export type AggregateAnnex = {
    _count: AnnexCountAggregateOutputType | null
    _avg: AnnexAvgAggregateOutputType | null
    _sum: AnnexSumAggregateOutputType | null
    _min: AnnexMinAggregateOutputType | null
    _max: AnnexMaxAggregateOutputType | null
  }

  export type AnnexAvgAggregateOutputType = {
    id: number | null
    projectId: number | null
  }

  export type AnnexSumAggregateOutputType = {
    id: number | null
    projectId: number | null
  }

  export type AnnexMinAggregateOutputType = {
    id: number | null
    projectId: number | null
    annexType: string | null
  }

  export type AnnexMaxAggregateOutputType = {
    id: number | null
    projectId: number | null
    annexType: string | null
  }

  export type AnnexCountAggregateOutputType = {
    id: number
    projectId: number
    annexType: number
    content: number
    _all: number
  }


  export type AnnexAvgAggregateInputType = {
    id?: true
    projectId?: true
  }

  export type AnnexSumAggregateInputType = {
    id?: true
    projectId?: true
  }

  export type AnnexMinAggregateInputType = {
    id?: true
    projectId?: true
    annexType?: true
  }

  export type AnnexMaxAggregateInputType = {
    id?: true
    projectId?: true
    annexType?: true
  }

  export type AnnexCountAggregateInputType = {
    id?: true
    projectId?: true
    annexType?: true
    content?: true
    _all?: true
  }

  export type AnnexAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Annex to aggregate.
     */
    where?: AnnexWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Annexes to fetch.
     */
    orderBy?: AnnexOrderByWithRelationInput | AnnexOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnnexWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Annexes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Annexes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Annexes
    **/
    _count?: true | AnnexCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnnexAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnnexSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnnexMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnnexMaxAggregateInputType
  }

  export type GetAnnexAggregateType<T extends AnnexAggregateArgs> = {
        [P in keyof T & keyof AggregateAnnex]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnnex[P]>
      : GetScalarType<T[P], AggregateAnnex[P]>
  }




  export type AnnexGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnnexWhereInput
    orderBy?: AnnexOrderByWithAggregationInput | AnnexOrderByWithAggregationInput[]
    by: AnnexScalarFieldEnum[] | AnnexScalarFieldEnum
    having?: AnnexScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnnexCountAggregateInputType | true
    _avg?: AnnexAvgAggregateInputType
    _sum?: AnnexSumAggregateInputType
    _min?: AnnexMinAggregateInputType
    _max?: AnnexMaxAggregateInputType
  }

  export type AnnexGroupByOutputType = {
    id: number
    projectId: number
    annexType: string
    content: JsonValue | null
    _count: AnnexCountAggregateOutputType | null
    _avg: AnnexAvgAggregateOutputType | null
    _sum: AnnexSumAggregateOutputType | null
    _min: AnnexMinAggregateOutputType | null
    _max: AnnexMaxAggregateOutputType | null
  }

  type GetAnnexGroupByPayload<T extends AnnexGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnnexGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnnexGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnnexGroupByOutputType[P]>
            : GetScalarType<T[P], AnnexGroupByOutputType[P]>
        }
      >
    >


  export type AnnexSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    annexType?: boolean
    content?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["annex"]>



  export type AnnexSelectScalar = {
    id?: boolean
    projectId?: boolean
    annexType?: boolean
    content?: boolean
  }

  export type AnnexOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "annexType" | "content", ExtArgs["result"]["annex"]>
  export type AnnexInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $AnnexPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Annex"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      projectId: number
      annexType: string
      content: Prisma.JsonValue | null
    }, ExtArgs["result"]["annex"]>
    composites: {}
  }

  type AnnexGetPayload<S extends boolean | null | undefined | AnnexDefaultArgs> = $Result.GetResult<Prisma.$AnnexPayload, S>

  type AnnexCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnnexFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnnexCountAggregateInputType | true
    }

  export interface AnnexDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Annex'], meta: { name: 'Annex' } }
    /**
     * Find zero or one Annex that matches the filter.
     * @param {AnnexFindUniqueArgs} args - Arguments to find a Annex
     * @example
     * // Get one Annex
     * const annex = await prisma.annex.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnnexFindUniqueArgs>(args: SelectSubset<T, AnnexFindUniqueArgs<ExtArgs>>): Prisma__AnnexClient<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Annex that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnnexFindUniqueOrThrowArgs} args - Arguments to find a Annex
     * @example
     * // Get one Annex
     * const annex = await prisma.annex.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnnexFindUniqueOrThrowArgs>(args: SelectSubset<T, AnnexFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnnexClient<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Annex that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnnexFindFirstArgs} args - Arguments to find a Annex
     * @example
     * // Get one Annex
     * const annex = await prisma.annex.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnnexFindFirstArgs>(args?: SelectSubset<T, AnnexFindFirstArgs<ExtArgs>>): Prisma__AnnexClient<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Annex that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnnexFindFirstOrThrowArgs} args - Arguments to find a Annex
     * @example
     * // Get one Annex
     * const annex = await prisma.annex.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnnexFindFirstOrThrowArgs>(args?: SelectSubset<T, AnnexFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnnexClient<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Annexes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnnexFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Annexes
     * const annexes = await prisma.annex.findMany()
     * 
     * // Get first 10 Annexes
     * const annexes = await prisma.annex.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const annexWithIdOnly = await prisma.annex.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnnexFindManyArgs>(args?: SelectSubset<T, AnnexFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Annex.
     * @param {AnnexCreateArgs} args - Arguments to create a Annex.
     * @example
     * // Create one Annex
     * const Annex = await prisma.annex.create({
     *   data: {
     *     // ... data to create a Annex
     *   }
     * })
     * 
     */
    create<T extends AnnexCreateArgs>(args: SelectSubset<T, AnnexCreateArgs<ExtArgs>>): Prisma__AnnexClient<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Annexes.
     * @param {AnnexCreateManyArgs} args - Arguments to create many Annexes.
     * @example
     * // Create many Annexes
     * const annex = await prisma.annex.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnnexCreateManyArgs>(args?: SelectSubset<T, AnnexCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Annex.
     * @param {AnnexDeleteArgs} args - Arguments to delete one Annex.
     * @example
     * // Delete one Annex
     * const Annex = await prisma.annex.delete({
     *   where: {
     *     // ... filter to delete one Annex
     *   }
     * })
     * 
     */
    delete<T extends AnnexDeleteArgs>(args: SelectSubset<T, AnnexDeleteArgs<ExtArgs>>): Prisma__AnnexClient<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Annex.
     * @param {AnnexUpdateArgs} args - Arguments to update one Annex.
     * @example
     * // Update one Annex
     * const annex = await prisma.annex.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnnexUpdateArgs>(args: SelectSubset<T, AnnexUpdateArgs<ExtArgs>>): Prisma__AnnexClient<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Annexes.
     * @param {AnnexDeleteManyArgs} args - Arguments to filter Annexes to delete.
     * @example
     * // Delete a few Annexes
     * const { count } = await prisma.annex.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnnexDeleteManyArgs>(args?: SelectSubset<T, AnnexDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Annexes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnnexUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Annexes
     * const annex = await prisma.annex.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnnexUpdateManyArgs>(args: SelectSubset<T, AnnexUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Annex.
     * @param {AnnexUpsertArgs} args - Arguments to update or create a Annex.
     * @example
     * // Update or create a Annex
     * const annex = await prisma.annex.upsert({
     *   create: {
     *     // ... data to create a Annex
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Annex we want to update
     *   }
     * })
     */
    upsert<T extends AnnexUpsertArgs>(args: SelectSubset<T, AnnexUpsertArgs<ExtArgs>>): Prisma__AnnexClient<$Result.GetResult<Prisma.$AnnexPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Annexes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnnexCountArgs} args - Arguments to filter Annexes to count.
     * @example
     * // Count the number of Annexes
     * const count = await prisma.annex.count({
     *   where: {
     *     // ... the filter for the Annexes we want to count
     *   }
     * })
    **/
    count<T extends AnnexCountArgs>(
      args?: Subset<T, AnnexCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnnexCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Annex.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnnexAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnnexAggregateArgs>(args: Subset<T, AnnexAggregateArgs>): Prisma.PrismaPromise<GetAnnexAggregateType<T>>

    /**
     * Group by Annex.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnnexGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AnnexGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnnexGroupByArgs['orderBy'] }
        : { orderBy?: AnnexGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AnnexGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnnexGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Annex model
   */
  readonly fields: AnnexFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Annex.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnnexClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Annex model
   */
  interface AnnexFieldRefs {
    readonly id: FieldRef<"Annex", 'Int'>
    readonly projectId: FieldRef<"Annex", 'Int'>
    readonly annexType: FieldRef<"Annex", 'String'>
    readonly content: FieldRef<"Annex", 'Json'>
  }
    

  // Custom InputTypes
  /**
   * Annex findUnique
   */
  export type AnnexFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    /**
     * Filter, which Annex to fetch.
     */
    where: AnnexWhereUniqueInput
  }

  /**
   * Annex findUniqueOrThrow
   */
  export type AnnexFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    /**
     * Filter, which Annex to fetch.
     */
    where: AnnexWhereUniqueInput
  }

  /**
   * Annex findFirst
   */
  export type AnnexFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    /**
     * Filter, which Annex to fetch.
     */
    where?: AnnexWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Annexes to fetch.
     */
    orderBy?: AnnexOrderByWithRelationInput | AnnexOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Annexes.
     */
    cursor?: AnnexWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Annexes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Annexes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Annexes.
     */
    distinct?: AnnexScalarFieldEnum | AnnexScalarFieldEnum[]
  }

  /**
   * Annex findFirstOrThrow
   */
  export type AnnexFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    /**
     * Filter, which Annex to fetch.
     */
    where?: AnnexWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Annexes to fetch.
     */
    orderBy?: AnnexOrderByWithRelationInput | AnnexOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Annexes.
     */
    cursor?: AnnexWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Annexes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Annexes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Annexes.
     */
    distinct?: AnnexScalarFieldEnum | AnnexScalarFieldEnum[]
  }

  /**
   * Annex findMany
   */
  export type AnnexFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    /**
     * Filter, which Annexes to fetch.
     */
    where?: AnnexWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Annexes to fetch.
     */
    orderBy?: AnnexOrderByWithRelationInput | AnnexOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Annexes.
     */
    cursor?: AnnexWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Annexes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Annexes.
     */
    skip?: number
    distinct?: AnnexScalarFieldEnum | AnnexScalarFieldEnum[]
  }

  /**
   * Annex create
   */
  export type AnnexCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    /**
     * The data needed to create a Annex.
     */
    data: XOR<AnnexCreateInput, AnnexUncheckedCreateInput>
  }

  /**
   * Annex createMany
   */
  export type AnnexCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Annexes.
     */
    data: AnnexCreateManyInput | AnnexCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Annex update
   */
  export type AnnexUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    /**
     * The data needed to update a Annex.
     */
    data: XOR<AnnexUpdateInput, AnnexUncheckedUpdateInput>
    /**
     * Choose, which Annex to update.
     */
    where: AnnexWhereUniqueInput
  }

  /**
   * Annex updateMany
   */
  export type AnnexUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Annexes.
     */
    data: XOR<AnnexUpdateManyMutationInput, AnnexUncheckedUpdateManyInput>
    /**
     * Filter which Annexes to update
     */
    where?: AnnexWhereInput
    /**
     * Limit how many Annexes to update.
     */
    limit?: number
  }

  /**
   * Annex upsert
   */
  export type AnnexUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    /**
     * The filter to search for the Annex to update in case it exists.
     */
    where: AnnexWhereUniqueInput
    /**
     * In case the Annex found by the `where` argument doesn't exist, create a new Annex with this data.
     */
    create: XOR<AnnexCreateInput, AnnexUncheckedCreateInput>
    /**
     * In case the Annex was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnnexUpdateInput, AnnexUncheckedUpdateInput>
  }

  /**
   * Annex delete
   */
  export type AnnexDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
    /**
     * Filter which Annex to delete.
     */
    where: AnnexWhereUniqueInput
  }

  /**
   * Annex deleteMany
   */
  export type AnnexDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Annexes to delete
     */
    where?: AnnexWhereInput
    /**
     * Limit how many Annexes to delete.
     */
    limit?: number
  }

  /**
   * Annex without action
   */
  export type AnnexDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Annex
     */
    select?: AnnexSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Annex
     */
    omit?: AnnexOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnnexInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    role: 'role',
    createdAt: 'createdAt',
    resetToken: 'resetToken',
    resetTokenExpiry: 'resetTokenExpiry'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const OrganizationScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    name: 'name',
    location: 'location',
    type: 'type',
    otherTypeDescription: 'otherTypeDescription',
    isIndigenous: 'isIndigenous',
    isWomenGroup: 'isWomenGroup',
    isYouthGroup: 'isYouthGroup',
    isDisabledGroup: 'isDisabledGroup',
    yearsExistence: 'yearsExistence',
    objectiveActivities: 'objectiveActivities',
    structureGovernance: 'structureGovernance',
    legalStatus: 'legalStatus',
    previousExperience: 'previousExperience',
    pmfParticipation: 'pmfParticipation',
    pmfEngagementDesc: 'pmfEngagementDesc'
  };

  export type OrganizationScalarFieldEnum = (typeof OrganizationScalarFieldEnum)[keyof typeof OrganizationScalarFieldEnum]


  export const ProjectScalarFieldEnum: {
    id: 'id',
    organizationId: 'organizationId',
    strategicInitiative: 'strategicInitiative',
    interventionDomain: 'interventionDomain',
    secondaryInitiatives: 'secondaryInitiatives',
    secondaryDomains: 'secondaryDomains',
    durationMonths: 'durationMonths',
    fundingRequested: 'fundingRequested',
    summary: 'summary',
    justification: 'justification',
    objectives: 'objectives',
    outcomes: 'outcomes',
    activities: 'activities',
    implementationPlan: 'implementationPlan',
    stakeholders: 'stakeholders',
    inclusionDetails: 'inclusionDetails',
    impactSustainability: 'impactSustainability',
    innovation: 'innovation',
    knowledgeManagement: 'knowledgeManagement',
    status: 'status',
    meritScore: 'meritScore',
    submittedAt: 'submittedAt'
  };

  export type ProjectScalarFieldEnum = (typeof ProjectScalarFieldEnum)[keyof typeof ProjectScalarFieldEnum]


  export const RiskScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    description: 'description',
    mitigation: 'mitigation',
    riskType: 'riskType'
  };

  export type RiskScalarFieldEnum = (typeof RiskScalarFieldEnum)[keyof typeof RiskScalarFieldEnum]


  export const BudgetScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    category: 'category',
    amountLocal: 'amountLocal',
    amountUsd: 'amountUsd',
    period: 'period'
  };

  export type BudgetScalarFieldEnum = (typeof BudgetScalarFieldEnum)[keyof typeof BudgetScalarFieldEnum]


  export const CofinancingScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    source: 'source',
    nature: 'nature',
    amount: 'amount'
  };

  export type CofinancingScalarFieldEnum = (typeof CofinancingScalarFieldEnum)[keyof typeof CofinancingScalarFieldEnum]


  export const AttachmentScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    fileName: 'fileName',
    filePath: 'filePath',
    type: 'type',
    uploadedAt: 'uploadedAt'
  };

  export type AttachmentScalarFieldEnum = (typeof AttachmentScalarFieldEnum)[keyof typeof AttachmentScalarFieldEnum]


  export const AnnexScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    annexType: 'annexType',
    content: 'content'
  };

  export type AnnexScalarFieldEnum = (typeof AnnexScalarFieldEnum)[keyof typeof AnnexScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const UserOrderByRelevanceFieldEnum: {
    email: 'email',
    password: 'password',
    role: 'role',
    resetToken: 'resetToken'
  };

  export type UserOrderByRelevanceFieldEnum = (typeof UserOrderByRelevanceFieldEnum)[keyof typeof UserOrderByRelevanceFieldEnum]


  export const OrganizationOrderByRelevanceFieldEnum: {
    name: 'name',
    location: 'location',
    type: 'type',
    otherTypeDescription: 'otherTypeDescription',
    objectiveActivities: 'objectiveActivities',
    structureGovernance: 'structureGovernance',
    legalStatus: 'legalStatus',
    previousExperience: 'previousExperience',
    pmfEngagementDesc: 'pmfEngagementDesc'
  };

  export type OrganizationOrderByRelevanceFieldEnum = (typeof OrganizationOrderByRelevanceFieldEnum)[keyof typeof OrganizationOrderByRelevanceFieldEnum]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const ProjectOrderByRelevanceFieldEnum: {
    strategicInitiative: 'strategicInitiative',
    interventionDomain: 'interventionDomain',
    summary: 'summary',
    justification: 'justification',
    implementationPlan: 'implementationPlan',
    stakeholders: 'stakeholders',
    inclusionDetails: 'inclusionDetails',
    impactSustainability: 'impactSustainability',
    innovation: 'innovation',
    knowledgeManagement: 'knowledgeManagement',
    status: 'status'
  };

  export type ProjectOrderByRelevanceFieldEnum = (typeof ProjectOrderByRelevanceFieldEnum)[keyof typeof ProjectOrderByRelevanceFieldEnum]


  export const RiskOrderByRelevanceFieldEnum: {
    description: 'description',
    mitigation: 'mitigation',
    riskType: 'riskType'
  };

  export type RiskOrderByRelevanceFieldEnum = (typeof RiskOrderByRelevanceFieldEnum)[keyof typeof RiskOrderByRelevanceFieldEnum]


  export const BudgetOrderByRelevanceFieldEnum: {
    category: 'category',
    period: 'period'
  };

  export type BudgetOrderByRelevanceFieldEnum = (typeof BudgetOrderByRelevanceFieldEnum)[keyof typeof BudgetOrderByRelevanceFieldEnum]


  export const CofinancingOrderByRelevanceFieldEnum: {
    source: 'source',
    nature: 'nature'
  };

  export type CofinancingOrderByRelevanceFieldEnum = (typeof CofinancingOrderByRelevanceFieldEnum)[keyof typeof CofinancingOrderByRelevanceFieldEnum]


  export const AttachmentOrderByRelevanceFieldEnum: {
    fileName: 'fileName',
    filePath: 'filePath',
    type: 'type'
  };

  export type AttachmentOrderByRelevanceFieldEnum = (typeof AttachmentOrderByRelevanceFieldEnum)[keyof typeof AttachmentOrderByRelevanceFieldEnum]


  export const AnnexOrderByRelevanceFieldEnum: {
    annexType: 'annexType'
  };

  export type AnnexOrderByRelevanceFieldEnum = (typeof AnnexOrderByRelevanceFieldEnum)[keyof typeof AnnexOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    resetToken?: StringNullableFilter<"User"> | string | null
    resetTokenExpiry?: DateTimeNullableFilter<"User"> | Date | string | null
    organization?: XOR<OrganizationNullableScalarRelationFilter, OrganizationWhereInput> | null
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    resetToken?: SortOrderInput | SortOrder
    resetTokenExpiry?: SortOrderInput | SortOrder
    organization?: OrganizationOrderByWithRelationInput
    _relevance?: UserOrderByRelevanceInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    resetToken?: StringNullableFilter<"User"> | string | null
    resetTokenExpiry?: DateTimeNullableFilter<"User"> | Date | string | null
    organization?: XOR<OrganizationNullableScalarRelationFilter, OrganizationWhereInput> | null
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    resetToken?: SortOrderInput | SortOrder
    resetTokenExpiry?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    role?: StringWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    resetToken?: StringNullableWithAggregatesFilter<"User"> | string | null
    resetTokenExpiry?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
  }

  export type OrganizationWhereInput = {
    AND?: OrganizationWhereInput | OrganizationWhereInput[]
    OR?: OrganizationWhereInput[]
    NOT?: OrganizationWhereInput | OrganizationWhereInput[]
    id?: IntFilter<"Organization"> | number
    userId?: IntFilter<"Organization"> | number
    name?: StringFilter<"Organization"> | string
    location?: StringNullableFilter<"Organization"> | string | null
    type?: StringFilter<"Organization"> | string
    otherTypeDescription?: StringNullableFilter<"Organization"> | string | null
    isIndigenous?: BoolFilter<"Organization"> | boolean
    isWomenGroup?: BoolFilter<"Organization"> | boolean
    isYouthGroup?: BoolFilter<"Organization"> | boolean
    isDisabledGroup?: BoolFilter<"Organization"> | boolean
    yearsExistence?: IntNullableFilter<"Organization"> | number | null
    objectiveActivities?: StringNullableFilter<"Organization"> | string | null
    structureGovernance?: StringNullableFilter<"Organization"> | string | null
    legalStatus?: StringNullableFilter<"Organization"> | string | null
    previousExperience?: StringNullableFilter<"Organization"> | string | null
    pmfParticipation?: BoolFilter<"Organization"> | boolean
    pmfEngagementDesc?: StringNullableFilter<"Organization"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    projects?: ProjectListRelationFilter
  }

  export type OrganizationOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    location?: SortOrderInput | SortOrder
    type?: SortOrder
    otherTypeDescription?: SortOrderInput | SortOrder
    isIndigenous?: SortOrder
    isWomenGroup?: SortOrder
    isYouthGroup?: SortOrder
    isDisabledGroup?: SortOrder
    yearsExistence?: SortOrderInput | SortOrder
    objectiveActivities?: SortOrderInput | SortOrder
    structureGovernance?: SortOrderInput | SortOrder
    legalStatus?: SortOrderInput | SortOrder
    previousExperience?: SortOrderInput | SortOrder
    pmfParticipation?: SortOrder
    pmfEngagementDesc?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
    projects?: ProjectOrderByRelationAggregateInput
    _relevance?: OrganizationOrderByRelevanceInput
  }

  export type OrganizationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userId?: number
    AND?: OrganizationWhereInput | OrganizationWhereInput[]
    OR?: OrganizationWhereInput[]
    NOT?: OrganizationWhereInput | OrganizationWhereInput[]
    name?: StringFilter<"Organization"> | string
    location?: StringNullableFilter<"Organization"> | string | null
    type?: StringFilter<"Organization"> | string
    otherTypeDescription?: StringNullableFilter<"Organization"> | string | null
    isIndigenous?: BoolFilter<"Organization"> | boolean
    isWomenGroup?: BoolFilter<"Organization"> | boolean
    isYouthGroup?: BoolFilter<"Organization"> | boolean
    isDisabledGroup?: BoolFilter<"Organization"> | boolean
    yearsExistence?: IntNullableFilter<"Organization"> | number | null
    objectiveActivities?: StringNullableFilter<"Organization"> | string | null
    structureGovernance?: StringNullableFilter<"Organization"> | string | null
    legalStatus?: StringNullableFilter<"Organization"> | string | null
    previousExperience?: StringNullableFilter<"Organization"> | string | null
    pmfParticipation?: BoolFilter<"Organization"> | boolean
    pmfEngagementDesc?: StringNullableFilter<"Organization"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    projects?: ProjectListRelationFilter
  }, "id" | "userId">

  export type OrganizationOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    location?: SortOrderInput | SortOrder
    type?: SortOrder
    otherTypeDescription?: SortOrderInput | SortOrder
    isIndigenous?: SortOrder
    isWomenGroup?: SortOrder
    isYouthGroup?: SortOrder
    isDisabledGroup?: SortOrder
    yearsExistence?: SortOrderInput | SortOrder
    objectiveActivities?: SortOrderInput | SortOrder
    structureGovernance?: SortOrderInput | SortOrder
    legalStatus?: SortOrderInput | SortOrder
    previousExperience?: SortOrderInput | SortOrder
    pmfParticipation?: SortOrder
    pmfEngagementDesc?: SortOrderInput | SortOrder
    _count?: OrganizationCountOrderByAggregateInput
    _avg?: OrganizationAvgOrderByAggregateInput
    _max?: OrganizationMaxOrderByAggregateInput
    _min?: OrganizationMinOrderByAggregateInput
    _sum?: OrganizationSumOrderByAggregateInput
  }

  export type OrganizationScalarWhereWithAggregatesInput = {
    AND?: OrganizationScalarWhereWithAggregatesInput | OrganizationScalarWhereWithAggregatesInput[]
    OR?: OrganizationScalarWhereWithAggregatesInput[]
    NOT?: OrganizationScalarWhereWithAggregatesInput | OrganizationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Organization"> | number
    userId?: IntWithAggregatesFilter<"Organization"> | number
    name?: StringWithAggregatesFilter<"Organization"> | string
    location?: StringNullableWithAggregatesFilter<"Organization"> | string | null
    type?: StringWithAggregatesFilter<"Organization"> | string
    otherTypeDescription?: StringNullableWithAggregatesFilter<"Organization"> | string | null
    isIndigenous?: BoolWithAggregatesFilter<"Organization"> | boolean
    isWomenGroup?: BoolWithAggregatesFilter<"Organization"> | boolean
    isYouthGroup?: BoolWithAggregatesFilter<"Organization"> | boolean
    isDisabledGroup?: BoolWithAggregatesFilter<"Organization"> | boolean
    yearsExistence?: IntNullableWithAggregatesFilter<"Organization"> | number | null
    objectiveActivities?: StringNullableWithAggregatesFilter<"Organization"> | string | null
    structureGovernance?: StringNullableWithAggregatesFilter<"Organization"> | string | null
    legalStatus?: StringNullableWithAggregatesFilter<"Organization"> | string | null
    previousExperience?: StringNullableWithAggregatesFilter<"Organization"> | string | null
    pmfParticipation?: BoolWithAggregatesFilter<"Organization"> | boolean
    pmfEngagementDesc?: StringNullableWithAggregatesFilter<"Organization"> | string | null
  }

  export type ProjectWhereInput = {
    AND?: ProjectWhereInput | ProjectWhereInput[]
    OR?: ProjectWhereInput[]
    NOT?: ProjectWhereInput | ProjectWhereInput[]
    id?: IntFilter<"Project"> | number
    organizationId?: IntFilter<"Project"> | number
    strategicInitiative?: StringNullableFilter<"Project"> | string | null
    interventionDomain?: StringNullableFilter<"Project"> | string | null
    secondaryInitiatives?: JsonNullableFilter<"Project">
    secondaryDomains?: JsonNullableFilter<"Project">
    durationMonths?: IntNullableFilter<"Project"> | number | null
    fundingRequested?: FloatNullableFilter<"Project"> | number | null
    summary?: StringNullableFilter<"Project"> | string | null
    justification?: StringNullableFilter<"Project"> | string | null
    objectives?: JsonNullableFilter<"Project">
    outcomes?: JsonNullableFilter<"Project">
    activities?: JsonNullableFilter<"Project">
    implementationPlan?: StringNullableFilter<"Project"> | string | null
    stakeholders?: StringNullableFilter<"Project"> | string | null
    inclusionDetails?: StringNullableFilter<"Project"> | string | null
    impactSustainability?: StringNullableFilter<"Project"> | string | null
    innovation?: StringNullableFilter<"Project"> | string | null
    knowledgeManagement?: StringNullableFilter<"Project"> | string | null
    status?: StringFilter<"Project"> | string
    meritScore?: IntFilter<"Project"> | number
    submittedAt?: DateTimeNullableFilter<"Project"> | Date | string | null
    organization?: XOR<OrganizationScalarRelationFilter, OrganizationWhereInput>
    risks?: RiskListRelationFilter
    budgets?: BudgetListRelationFilter
    cofinancings?: CofinancingListRelationFilter
    attachments?: AttachmentListRelationFilter
    annexes?: AnnexListRelationFilter
  }

  export type ProjectOrderByWithRelationInput = {
    id?: SortOrder
    organizationId?: SortOrder
    strategicInitiative?: SortOrderInput | SortOrder
    interventionDomain?: SortOrderInput | SortOrder
    secondaryInitiatives?: SortOrderInput | SortOrder
    secondaryDomains?: SortOrderInput | SortOrder
    durationMonths?: SortOrderInput | SortOrder
    fundingRequested?: SortOrderInput | SortOrder
    summary?: SortOrderInput | SortOrder
    justification?: SortOrderInput | SortOrder
    objectives?: SortOrderInput | SortOrder
    outcomes?: SortOrderInput | SortOrder
    activities?: SortOrderInput | SortOrder
    implementationPlan?: SortOrderInput | SortOrder
    stakeholders?: SortOrderInput | SortOrder
    inclusionDetails?: SortOrderInput | SortOrder
    impactSustainability?: SortOrderInput | SortOrder
    innovation?: SortOrderInput | SortOrder
    knowledgeManagement?: SortOrderInput | SortOrder
    status?: SortOrder
    meritScore?: SortOrder
    submittedAt?: SortOrderInput | SortOrder
    organization?: OrganizationOrderByWithRelationInput
    risks?: RiskOrderByRelationAggregateInput
    budgets?: BudgetOrderByRelationAggregateInput
    cofinancings?: CofinancingOrderByRelationAggregateInput
    attachments?: AttachmentOrderByRelationAggregateInput
    annexes?: AnnexOrderByRelationAggregateInput
    _relevance?: ProjectOrderByRelevanceInput
  }

  export type ProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ProjectWhereInput | ProjectWhereInput[]
    OR?: ProjectWhereInput[]
    NOT?: ProjectWhereInput | ProjectWhereInput[]
    organizationId?: IntFilter<"Project"> | number
    strategicInitiative?: StringNullableFilter<"Project"> | string | null
    interventionDomain?: StringNullableFilter<"Project"> | string | null
    secondaryInitiatives?: JsonNullableFilter<"Project">
    secondaryDomains?: JsonNullableFilter<"Project">
    durationMonths?: IntNullableFilter<"Project"> | number | null
    fundingRequested?: FloatNullableFilter<"Project"> | number | null
    summary?: StringNullableFilter<"Project"> | string | null
    justification?: StringNullableFilter<"Project"> | string | null
    objectives?: JsonNullableFilter<"Project">
    outcomes?: JsonNullableFilter<"Project">
    activities?: JsonNullableFilter<"Project">
    implementationPlan?: StringNullableFilter<"Project"> | string | null
    stakeholders?: StringNullableFilter<"Project"> | string | null
    inclusionDetails?: StringNullableFilter<"Project"> | string | null
    impactSustainability?: StringNullableFilter<"Project"> | string | null
    innovation?: StringNullableFilter<"Project"> | string | null
    knowledgeManagement?: StringNullableFilter<"Project"> | string | null
    status?: StringFilter<"Project"> | string
    meritScore?: IntFilter<"Project"> | number
    submittedAt?: DateTimeNullableFilter<"Project"> | Date | string | null
    organization?: XOR<OrganizationScalarRelationFilter, OrganizationWhereInput>
    risks?: RiskListRelationFilter
    budgets?: BudgetListRelationFilter
    cofinancings?: CofinancingListRelationFilter
    attachments?: AttachmentListRelationFilter
    annexes?: AnnexListRelationFilter
  }, "id">

  export type ProjectOrderByWithAggregationInput = {
    id?: SortOrder
    organizationId?: SortOrder
    strategicInitiative?: SortOrderInput | SortOrder
    interventionDomain?: SortOrderInput | SortOrder
    secondaryInitiatives?: SortOrderInput | SortOrder
    secondaryDomains?: SortOrderInput | SortOrder
    durationMonths?: SortOrderInput | SortOrder
    fundingRequested?: SortOrderInput | SortOrder
    summary?: SortOrderInput | SortOrder
    justification?: SortOrderInput | SortOrder
    objectives?: SortOrderInput | SortOrder
    outcomes?: SortOrderInput | SortOrder
    activities?: SortOrderInput | SortOrder
    implementationPlan?: SortOrderInput | SortOrder
    stakeholders?: SortOrderInput | SortOrder
    inclusionDetails?: SortOrderInput | SortOrder
    impactSustainability?: SortOrderInput | SortOrder
    innovation?: SortOrderInput | SortOrder
    knowledgeManagement?: SortOrderInput | SortOrder
    status?: SortOrder
    meritScore?: SortOrder
    submittedAt?: SortOrderInput | SortOrder
    _count?: ProjectCountOrderByAggregateInput
    _avg?: ProjectAvgOrderByAggregateInput
    _max?: ProjectMaxOrderByAggregateInput
    _min?: ProjectMinOrderByAggregateInput
    _sum?: ProjectSumOrderByAggregateInput
  }

  export type ProjectScalarWhereWithAggregatesInput = {
    AND?: ProjectScalarWhereWithAggregatesInput | ProjectScalarWhereWithAggregatesInput[]
    OR?: ProjectScalarWhereWithAggregatesInput[]
    NOT?: ProjectScalarWhereWithAggregatesInput | ProjectScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Project"> | number
    organizationId?: IntWithAggregatesFilter<"Project"> | number
    strategicInitiative?: StringNullableWithAggregatesFilter<"Project"> | string | null
    interventionDomain?: StringNullableWithAggregatesFilter<"Project"> | string | null
    secondaryInitiatives?: JsonNullableWithAggregatesFilter<"Project">
    secondaryDomains?: JsonNullableWithAggregatesFilter<"Project">
    durationMonths?: IntNullableWithAggregatesFilter<"Project"> | number | null
    fundingRequested?: FloatNullableWithAggregatesFilter<"Project"> | number | null
    summary?: StringNullableWithAggregatesFilter<"Project"> | string | null
    justification?: StringNullableWithAggregatesFilter<"Project"> | string | null
    objectives?: JsonNullableWithAggregatesFilter<"Project">
    outcomes?: JsonNullableWithAggregatesFilter<"Project">
    activities?: JsonNullableWithAggregatesFilter<"Project">
    implementationPlan?: StringNullableWithAggregatesFilter<"Project"> | string | null
    stakeholders?: StringNullableWithAggregatesFilter<"Project"> | string | null
    inclusionDetails?: StringNullableWithAggregatesFilter<"Project"> | string | null
    impactSustainability?: StringNullableWithAggregatesFilter<"Project"> | string | null
    innovation?: StringNullableWithAggregatesFilter<"Project"> | string | null
    knowledgeManagement?: StringNullableWithAggregatesFilter<"Project"> | string | null
    status?: StringWithAggregatesFilter<"Project"> | string
    meritScore?: IntWithAggregatesFilter<"Project"> | number
    submittedAt?: DateTimeNullableWithAggregatesFilter<"Project"> | Date | string | null
  }

  export type RiskWhereInput = {
    AND?: RiskWhereInput | RiskWhereInput[]
    OR?: RiskWhereInput[]
    NOT?: RiskWhereInput | RiskWhereInput[]
    id?: IntFilter<"Risk"> | number
    projectId?: IntFilter<"Risk"> | number
    description?: StringNullableFilter<"Risk"> | string | null
    mitigation?: StringNullableFilter<"Risk"> | string | null
    riskType?: StringNullableFilter<"Risk"> | string | null
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }

  export type RiskOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    description?: SortOrderInput | SortOrder
    mitigation?: SortOrderInput | SortOrder
    riskType?: SortOrderInput | SortOrder
    project?: ProjectOrderByWithRelationInput
    _relevance?: RiskOrderByRelevanceInput
  }

  export type RiskWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: RiskWhereInput | RiskWhereInput[]
    OR?: RiskWhereInput[]
    NOT?: RiskWhereInput | RiskWhereInput[]
    projectId?: IntFilter<"Risk"> | number
    description?: StringNullableFilter<"Risk"> | string | null
    mitigation?: StringNullableFilter<"Risk"> | string | null
    riskType?: StringNullableFilter<"Risk"> | string | null
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }, "id">

  export type RiskOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    description?: SortOrderInput | SortOrder
    mitigation?: SortOrderInput | SortOrder
    riskType?: SortOrderInput | SortOrder
    _count?: RiskCountOrderByAggregateInput
    _avg?: RiskAvgOrderByAggregateInput
    _max?: RiskMaxOrderByAggregateInput
    _min?: RiskMinOrderByAggregateInput
    _sum?: RiskSumOrderByAggregateInput
  }

  export type RiskScalarWhereWithAggregatesInput = {
    AND?: RiskScalarWhereWithAggregatesInput | RiskScalarWhereWithAggregatesInput[]
    OR?: RiskScalarWhereWithAggregatesInput[]
    NOT?: RiskScalarWhereWithAggregatesInput | RiskScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Risk"> | number
    projectId?: IntWithAggregatesFilter<"Risk"> | number
    description?: StringNullableWithAggregatesFilter<"Risk"> | string | null
    mitigation?: StringNullableWithAggregatesFilter<"Risk"> | string | null
    riskType?: StringNullableWithAggregatesFilter<"Risk"> | string | null
  }

  export type BudgetWhereInput = {
    AND?: BudgetWhereInput | BudgetWhereInput[]
    OR?: BudgetWhereInput[]
    NOT?: BudgetWhereInput | BudgetWhereInput[]
    id?: IntFilter<"Budget"> | number
    projectId?: IntFilter<"Budget"> | number
    category?: StringNullableFilter<"Budget"> | string | null
    amountLocal?: FloatNullableFilter<"Budget"> | number | null
    amountUsd?: FloatNullableFilter<"Budget"> | number | null
    period?: StringNullableFilter<"Budget"> | string | null
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }

  export type BudgetOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrderInput | SortOrder
    amountLocal?: SortOrderInput | SortOrder
    amountUsd?: SortOrderInput | SortOrder
    period?: SortOrderInput | SortOrder
    project?: ProjectOrderByWithRelationInput
    _relevance?: BudgetOrderByRelevanceInput
  }

  export type BudgetWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: BudgetWhereInput | BudgetWhereInput[]
    OR?: BudgetWhereInput[]
    NOT?: BudgetWhereInput | BudgetWhereInput[]
    projectId?: IntFilter<"Budget"> | number
    category?: StringNullableFilter<"Budget"> | string | null
    amountLocal?: FloatNullableFilter<"Budget"> | number | null
    amountUsd?: FloatNullableFilter<"Budget"> | number | null
    period?: StringNullableFilter<"Budget"> | string | null
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }, "id">

  export type BudgetOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrderInput | SortOrder
    amountLocal?: SortOrderInput | SortOrder
    amountUsd?: SortOrderInput | SortOrder
    period?: SortOrderInput | SortOrder
    _count?: BudgetCountOrderByAggregateInput
    _avg?: BudgetAvgOrderByAggregateInput
    _max?: BudgetMaxOrderByAggregateInput
    _min?: BudgetMinOrderByAggregateInput
    _sum?: BudgetSumOrderByAggregateInput
  }

  export type BudgetScalarWhereWithAggregatesInput = {
    AND?: BudgetScalarWhereWithAggregatesInput | BudgetScalarWhereWithAggregatesInput[]
    OR?: BudgetScalarWhereWithAggregatesInput[]
    NOT?: BudgetScalarWhereWithAggregatesInput | BudgetScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Budget"> | number
    projectId?: IntWithAggregatesFilter<"Budget"> | number
    category?: StringNullableWithAggregatesFilter<"Budget"> | string | null
    amountLocal?: FloatNullableWithAggregatesFilter<"Budget"> | number | null
    amountUsd?: FloatNullableWithAggregatesFilter<"Budget"> | number | null
    period?: StringNullableWithAggregatesFilter<"Budget"> | string | null
  }

  export type CofinancingWhereInput = {
    AND?: CofinancingWhereInput | CofinancingWhereInput[]
    OR?: CofinancingWhereInput[]
    NOT?: CofinancingWhereInput | CofinancingWhereInput[]
    id?: IntFilter<"Cofinancing"> | number
    projectId?: IntFilter<"Cofinancing"> | number
    source?: StringNullableFilter<"Cofinancing"> | string | null
    nature?: StringNullableFilter<"Cofinancing"> | string | null
    amount?: FloatNullableFilter<"Cofinancing"> | number | null
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }

  export type CofinancingOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    source?: SortOrderInput | SortOrder
    nature?: SortOrderInput | SortOrder
    amount?: SortOrderInput | SortOrder
    project?: ProjectOrderByWithRelationInput
    _relevance?: CofinancingOrderByRelevanceInput
  }

  export type CofinancingWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CofinancingWhereInput | CofinancingWhereInput[]
    OR?: CofinancingWhereInput[]
    NOT?: CofinancingWhereInput | CofinancingWhereInput[]
    projectId?: IntFilter<"Cofinancing"> | number
    source?: StringNullableFilter<"Cofinancing"> | string | null
    nature?: StringNullableFilter<"Cofinancing"> | string | null
    amount?: FloatNullableFilter<"Cofinancing"> | number | null
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }, "id">

  export type CofinancingOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    source?: SortOrderInput | SortOrder
    nature?: SortOrderInput | SortOrder
    amount?: SortOrderInput | SortOrder
    _count?: CofinancingCountOrderByAggregateInput
    _avg?: CofinancingAvgOrderByAggregateInput
    _max?: CofinancingMaxOrderByAggregateInput
    _min?: CofinancingMinOrderByAggregateInput
    _sum?: CofinancingSumOrderByAggregateInput
  }

  export type CofinancingScalarWhereWithAggregatesInput = {
    AND?: CofinancingScalarWhereWithAggregatesInput | CofinancingScalarWhereWithAggregatesInput[]
    OR?: CofinancingScalarWhereWithAggregatesInput[]
    NOT?: CofinancingScalarWhereWithAggregatesInput | CofinancingScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Cofinancing"> | number
    projectId?: IntWithAggregatesFilter<"Cofinancing"> | number
    source?: StringNullableWithAggregatesFilter<"Cofinancing"> | string | null
    nature?: StringNullableWithAggregatesFilter<"Cofinancing"> | string | null
    amount?: FloatNullableWithAggregatesFilter<"Cofinancing"> | number | null
  }

  export type AttachmentWhereInput = {
    AND?: AttachmentWhereInput | AttachmentWhereInput[]
    OR?: AttachmentWhereInput[]
    NOT?: AttachmentWhereInput | AttachmentWhereInput[]
    id?: IntFilter<"Attachment"> | number
    projectId?: IntFilter<"Attachment"> | number
    fileName?: StringNullableFilter<"Attachment"> | string | null
    filePath?: StringNullableFilter<"Attachment"> | string | null
    type?: StringNullableFilter<"Attachment"> | string | null
    uploadedAt?: DateTimeFilter<"Attachment"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }

  export type AttachmentOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    fileName?: SortOrderInput | SortOrder
    filePath?: SortOrderInput | SortOrder
    type?: SortOrderInput | SortOrder
    uploadedAt?: SortOrder
    project?: ProjectOrderByWithRelationInput
    _relevance?: AttachmentOrderByRelevanceInput
  }

  export type AttachmentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AttachmentWhereInput | AttachmentWhereInput[]
    OR?: AttachmentWhereInput[]
    NOT?: AttachmentWhereInput | AttachmentWhereInput[]
    projectId?: IntFilter<"Attachment"> | number
    fileName?: StringNullableFilter<"Attachment"> | string | null
    filePath?: StringNullableFilter<"Attachment"> | string | null
    type?: StringNullableFilter<"Attachment"> | string | null
    uploadedAt?: DateTimeFilter<"Attachment"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }, "id">

  export type AttachmentOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    fileName?: SortOrderInput | SortOrder
    filePath?: SortOrderInput | SortOrder
    type?: SortOrderInput | SortOrder
    uploadedAt?: SortOrder
    _count?: AttachmentCountOrderByAggregateInput
    _avg?: AttachmentAvgOrderByAggregateInput
    _max?: AttachmentMaxOrderByAggregateInput
    _min?: AttachmentMinOrderByAggregateInput
    _sum?: AttachmentSumOrderByAggregateInput
  }

  export type AttachmentScalarWhereWithAggregatesInput = {
    AND?: AttachmentScalarWhereWithAggregatesInput | AttachmentScalarWhereWithAggregatesInput[]
    OR?: AttachmentScalarWhereWithAggregatesInput[]
    NOT?: AttachmentScalarWhereWithAggregatesInput | AttachmentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Attachment"> | number
    projectId?: IntWithAggregatesFilter<"Attachment"> | number
    fileName?: StringNullableWithAggregatesFilter<"Attachment"> | string | null
    filePath?: StringNullableWithAggregatesFilter<"Attachment"> | string | null
    type?: StringNullableWithAggregatesFilter<"Attachment"> | string | null
    uploadedAt?: DateTimeWithAggregatesFilter<"Attachment"> | Date | string
  }

  export type AnnexWhereInput = {
    AND?: AnnexWhereInput | AnnexWhereInput[]
    OR?: AnnexWhereInput[]
    NOT?: AnnexWhereInput | AnnexWhereInput[]
    id?: IntFilter<"Annex"> | number
    projectId?: IntFilter<"Annex"> | number
    annexType?: StringFilter<"Annex"> | string
    content?: JsonNullableFilter<"Annex">
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }

  export type AnnexOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    annexType?: SortOrder
    content?: SortOrderInput | SortOrder
    project?: ProjectOrderByWithRelationInput
    _relevance?: AnnexOrderByRelevanceInput
  }

  export type AnnexWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AnnexWhereInput | AnnexWhereInput[]
    OR?: AnnexWhereInput[]
    NOT?: AnnexWhereInput | AnnexWhereInput[]
    projectId?: IntFilter<"Annex"> | number
    annexType?: StringFilter<"Annex"> | string
    content?: JsonNullableFilter<"Annex">
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }, "id">

  export type AnnexOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    annexType?: SortOrder
    content?: SortOrderInput | SortOrder
    _count?: AnnexCountOrderByAggregateInput
    _avg?: AnnexAvgOrderByAggregateInput
    _max?: AnnexMaxOrderByAggregateInput
    _min?: AnnexMinOrderByAggregateInput
    _sum?: AnnexSumOrderByAggregateInput
  }

  export type AnnexScalarWhereWithAggregatesInput = {
    AND?: AnnexScalarWhereWithAggregatesInput | AnnexScalarWhereWithAggregatesInput[]
    OR?: AnnexScalarWhereWithAggregatesInput[]
    NOT?: AnnexScalarWhereWithAggregatesInput | AnnexScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Annex"> | number
    projectId?: IntWithAggregatesFilter<"Annex"> | number
    annexType?: StringWithAggregatesFilter<"Annex"> | string
    content?: JsonNullableWithAggregatesFilter<"Annex">
  }

  export type UserCreateInput = {
    email: string
    password: string
    role?: string
    createdAt?: Date | string
    resetToken?: string | null
    resetTokenExpiry?: Date | string | null
    organization?: OrganizationCreateNestedOneWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    email: string
    password: string
    role?: string
    createdAt?: Date | string
    resetToken?: string | null
    resetTokenExpiry?: Date | string | null
    organization?: OrganizationUncheckedCreateNestedOneWithoutUserInput
  }

  export type UserUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resetToken?: NullableStringFieldUpdateOperationsInput | string | null
    resetTokenExpiry?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    organization?: OrganizationUpdateOneWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resetToken?: NullableStringFieldUpdateOperationsInput | string | null
    resetTokenExpiry?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    organization?: OrganizationUncheckedUpdateOneWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    email: string
    password: string
    role?: string
    createdAt?: Date | string
    resetToken?: string | null
    resetTokenExpiry?: Date | string | null
  }

  export type UserUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resetToken?: NullableStringFieldUpdateOperationsInput | string | null
    resetTokenExpiry?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resetToken?: NullableStringFieldUpdateOperationsInput | string | null
    resetTokenExpiry?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OrganizationCreateInput = {
    name: string
    location?: string | null
    type: string
    otherTypeDescription?: string | null
    isIndigenous?: boolean
    isWomenGroup?: boolean
    isYouthGroup?: boolean
    isDisabledGroup?: boolean
    yearsExistence?: number | null
    objectiveActivities?: string | null
    structureGovernance?: string | null
    legalStatus?: string | null
    previousExperience?: string | null
    pmfParticipation?: boolean
    pmfEngagementDesc?: string | null
    user: UserCreateNestedOneWithoutOrganizationInput
    projects?: ProjectCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationUncheckedCreateInput = {
    id?: number
    userId: number
    name: string
    location?: string | null
    type: string
    otherTypeDescription?: string | null
    isIndigenous?: boolean
    isWomenGroup?: boolean
    isYouthGroup?: boolean
    isDisabledGroup?: boolean
    yearsExistence?: number | null
    objectiveActivities?: string | null
    structureGovernance?: string | null
    legalStatus?: string | null
    previousExperience?: string | null
    pmfParticipation?: boolean
    pmfEngagementDesc?: string | null
    projects?: ProjectUncheckedCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    otherTypeDescription?: NullableStringFieldUpdateOperationsInput | string | null
    isIndigenous?: BoolFieldUpdateOperationsInput | boolean
    isWomenGroup?: BoolFieldUpdateOperationsInput | boolean
    isYouthGroup?: BoolFieldUpdateOperationsInput | boolean
    isDisabledGroup?: BoolFieldUpdateOperationsInput | boolean
    yearsExistence?: NullableIntFieldUpdateOperationsInput | number | null
    objectiveActivities?: NullableStringFieldUpdateOperationsInput | string | null
    structureGovernance?: NullableStringFieldUpdateOperationsInput | string | null
    legalStatus?: NullableStringFieldUpdateOperationsInput | string | null
    previousExperience?: NullableStringFieldUpdateOperationsInput | string | null
    pmfParticipation?: BoolFieldUpdateOperationsInput | boolean
    pmfEngagementDesc?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutOrganizationNestedInput
    projects?: ProjectUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    otherTypeDescription?: NullableStringFieldUpdateOperationsInput | string | null
    isIndigenous?: BoolFieldUpdateOperationsInput | boolean
    isWomenGroup?: BoolFieldUpdateOperationsInput | boolean
    isYouthGroup?: BoolFieldUpdateOperationsInput | boolean
    isDisabledGroup?: BoolFieldUpdateOperationsInput | boolean
    yearsExistence?: NullableIntFieldUpdateOperationsInput | number | null
    objectiveActivities?: NullableStringFieldUpdateOperationsInput | string | null
    structureGovernance?: NullableStringFieldUpdateOperationsInput | string | null
    legalStatus?: NullableStringFieldUpdateOperationsInput | string | null
    previousExperience?: NullableStringFieldUpdateOperationsInput | string | null
    pmfParticipation?: BoolFieldUpdateOperationsInput | boolean
    pmfEngagementDesc?: NullableStringFieldUpdateOperationsInput | string | null
    projects?: ProjectUncheckedUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationCreateManyInput = {
    id?: number
    userId: number
    name: string
    location?: string | null
    type: string
    otherTypeDescription?: string | null
    isIndigenous?: boolean
    isWomenGroup?: boolean
    isYouthGroup?: boolean
    isDisabledGroup?: boolean
    yearsExistence?: number | null
    objectiveActivities?: string | null
    structureGovernance?: string | null
    legalStatus?: string | null
    previousExperience?: string | null
    pmfParticipation?: boolean
    pmfEngagementDesc?: string | null
  }

  export type OrganizationUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    otherTypeDescription?: NullableStringFieldUpdateOperationsInput | string | null
    isIndigenous?: BoolFieldUpdateOperationsInput | boolean
    isWomenGroup?: BoolFieldUpdateOperationsInput | boolean
    isYouthGroup?: BoolFieldUpdateOperationsInput | boolean
    isDisabledGroup?: BoolFieldUpdateOperationsInput | boolean
    yearsExistence?: NullableIntFieldUpdateOperationsInput | number | null
    objectiveActivities?: NullableStringFieldUpdateOperationsInput | string | null
    structureGovernance?: NullableStringFieldUpdateOperationsInput | string | null
    legalStatus?: NullableStringFieldUpdateOperationsInput | string | null
    previousExperience?: NullableStringFieldUpdateOperationsInput | string | null
    pmfParticipation?: BoolFieldUpdateOperationsInput | boolean
    pmfEngagementDesc?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OrganizationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    otherTypeDescription?: NullableStringFieldUpdateOperationsInput | string | null
    isIndigenous?: BoolFieldUpdateOperationsInput | boolean
    isWomenGroup?: BoolFieldUpdateOperationsInput | boolean
    isYouthGroup?: BoolFieldUpdateOperationsInput | boolean
    isDisabledGroup?: BoolFieldUpdateOperationsInput | boolean
    yearsExistence?: NullableIntFieldUpdateOperationsInput | number | null
    objectiveActivities?: NullableStringFieldUpdateOperationsInput | string | null
    structureGovernance?: NullableStringFieldUpdateOperationsInput | string | null
    legalStatus?: NullableStringFieldUpdateOperationsInput | string | null
    previousExperience?: NullableStringFieldUpdateOperationsInput | string | null
    pmfParticipation?: BoolFieldUpdateOperationsInput | boolean
    pmfEngagementDesc?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProjectCreateInput = {
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    organization: OrganizationCreateNestedOneWithoutProjectsInput
    risks?: RiskCreateNestedManyWithoutProjectInput
    budgets?: BudgetCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingCreateNestedManyWithoutProjectInput
    attachments?: AttachmentCreateNestedManyWithoutProjectInput
    annexes?: AnnexCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateInput = {
    id?: number
    organizationId: number
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    risks?: RiskUncheckedCreateNestedManyWithoutProjectInput
    budgets?: BudgetUncheckedCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingUncheckedCreateNestedManyWithoutProjectInput
    attachments?: AttachmentUncheckedCreateNestedManyWithoutProjectInput
    annexes?: AnnexUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectUpdateInput = {
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    organization?: OrganizationUpdateOneRequiredWithoutProjectsNestedInput
    risks?: RiskUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    organizationId?: IntFieldUpdateOperationsInput | number
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    risks?: RiskUncheckedUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUncheckedUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUncheckedUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUncheckedUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateManyInput = {
    id?: number
    organizationId: number
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
  }

  export type ProjectUpdateManyMutationInput = {
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ProjectUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    organizationId?: IntFieldUpdateOperationsInput | number
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RiskCreateInput = {
    description?: string | null
    mitigation?: string | null
    riskType?: string | null
    project: ProjectCreateNestedOneWithoutRisksInput
  }

  export type RiskUncheckedCreateInput = {
    id?: number
    projectId: number
    description?: string | null
    mitigation?: string | null
    riskType?: string | null
  }

  export type RiskUpdateInput = {
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mitigation?: NullableStringFieldUpdateOperationsInput | string | null
    riskType?: NullableStringFieldUpdateOperationsInput | string | null
    project?: ProjectUpdateOneRequiredWithoutRisksNestedInput
  }

  export type RiskUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mitigation?: NullableStringFieldUpdateOperationsInput | string | null
    riskType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RiskCreateManyInput = {
    id?: number
    projectId: number
    description?: string | null
    mitigation?: string | null
    riskType?: string | null
  }

  export type RiskUpdateManyMutationInput = {
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mitigation?: NullableStringFieldUpdateOperationsInput | string | null
    riskType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RiskUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mitigation?: NullableStringFieldUpdateOperationsInput | string | null
    riskType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BudgetCreateInput = {
    category?: string | null
    amountLocal?: number | null
    amountUsd?: number | null
    period?: string | null
    project: ProjectCreateNestedOneWithoutBudgetsInput
  }

  export type BudgetUncheckedCreateInput = {
    id?: number
    projectId: number
    category?: string | null
    amountLocal?: number | null
    amountUsd?: number | null
    period?: string | null
  }

  export type BudgetUpdateInput = {
    category?: NullableStringFieldUpdateOperationsInput | string | null
    amountLocal?: NullableFloatFieldUpdateOperationsInput | number | null
    amountUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    period?: NullableStringFieldUpdateOperationsInput | string | null
    project?: ProjectUpdateOneRequiredWithoutBudgetsNestedInput
  }

  export type BudgetUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    category?: NullableStringFieldUpdateOperationsInput | string | null
    amountLocal?: NullableFloatFieldUpdateOperationsInput | number | null
    amountUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    period?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BudgetCreateManyInput = {
    id?: number
    projectId: number
    category?: string | null
    amountLocal?: number | null
    amountUsd?: number | null
    period?: string | null
  }

  export type BudgetUpdateManyMutationInput = {
    category?: NullableStringFieldUpdateOperationsInput | string | null
    amountLocal?: NullableFloatFieldUpdateOperationsInput | number | null
    amountUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    period?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BudgetUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    category?: NullableStringFieldUpdateOperationsInput | string | null
    amountLocal?: NullableFloatFieldUpdateOperationsInput | number | null
    amountUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    period?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CofinancingCreateInput = {
    source?: string | null
    nature?: string | null
    amount?: number | null
    project: ProjectCreateNestedOneWithoutCofinancingsInput
  }

  export type CofinancingUncheckedCreateInput = {
    id?: number
    projectId: number
    source?: string | null
    nature?: string | null
    amount?: number | null
  }

  export type CofinancingUpdateInput = {
    source?: NullableStringFieldUpdateOperationsInput | string | null
    nature?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableFloatFieldUpdateOperationsInput | number | null
    project?: ProjectUpdateOneRequiredWithoutCofinancingsNestedInput
  }

  export type CofinancingUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    source?: NullableStringFieldUpdateOperationsInput | string | null
    nature?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type CofinancingCreateManyInput = {
    id?: number
    projectId: number
    source?: string | null
    nature?: string | null
    amount?: number | null
  }

  export type CofinancingUpdateManyMutationInput = {
    source?: NullableStringFieldUpdateOperationsInput | string | null
    nature?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type CofinancingUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    source?: NullableStringFieldUpdateOperationsInput | string | null
    nature?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type AttachmentCreateInput = {
    fileName?: string | null
    filePath?: string | null
    type?: string | null
    uploadedAt?: Date | string
    project: ProjectCreateNestedOneWithoutAttachmentsInput
  }

  export type AttachmentUncheckedCreateInput = {
    id?: number
    projectId: number
    fileName?: string | null
    filePath?: string | null
    type?: string | null
    uploadedAt?: Date | string
  }

  export type AttachmentUpdateInput = {
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ProjectUpdateOneRequiredWithoutAttachmentsNestedInput
  }

  export type AttachmentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttachmentCreateManyInput = {
    id?: number
    projectId: number
    fileName?: string | null
    filePath?: string | null
    type?: string | null
    uploadedAt?: Date | string
  }

  export type AttachmentUpdateManyMutationInput = {
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttachmentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnnexCreateInput = {
    annexType: string
    content?: NullableJsonNullValueInput | InputJsonValue
    project: ProjectCreateNestedOneWithoutAnnexesInput
  }

  export type AnnexUncheckedCreateInput = {
    id?: number
    projectId: number
    annexType: string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type AnnexUpdateInput = {
    annexType?: StringFieldUpdateOperationsInput | string
    content?: NullableJsonNullValueInput | InputJsonValue
    project?: ProjectUpdateOneRequiredWithoutAnnexesNestedInput
  }

  export type AnnexUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    annexType?: StringFieldUpdateOperationsInput | string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type AnnexCreateManyInput = {
    id?: number
    projectId: number
    annexType: string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type AnnexUpdateManyMutationInput = {
    annexType?: StringFieldUpdateOperationsInput | string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type AnnexUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectId?: IntFieldUpdateOperationsInput | number
    annexType?: StringFieldUpdateOperationsInput | string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type OrganizationNullableScalarRelationFilter = {
    is?: OrganizationWhereInput | null
    isNot?: OrganizationWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UserOrderByRelevanceInput = {
    fields: UserOrderByRelevanceFieldEnum | UserOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    resetToken?: SortOrder
    resetTokenExpiry?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    resetToken?: SortOrder
    resetTokenExpiry?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    resetToken?: SortOrder
    resetTokenExpiry?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ProjectListRelationFilter = {
    every?: ProjectWhereInput
    some?: ProjectWhereInput
    none?: ProjectWhereInput
  }

  export type ProjectOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrganizationOrderByRelevanceInput = {
    fields: OrganizationOrderByRelevanceFieldEnum | OrganizationOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type OrganizationCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    location?: SortOrder
    type?: SortOrder
    otherTypeDescription?: SortOrder
    isIndigenous?: SortOrder
    isWomenGroup?: SortOrder
    isYouthGroup?: SortOrder
    isDisabledGroup?: SortOrder
    yearsExistence?: SortOrder
    objectiveActivities?: SortOrder
    structureGovernance?: SortOrder
    legalStatus?: SortOrder
    previousExperience?: SortOrder
    pmfParticipation?: SortOrder
    pmfEngagementDesc?: SortOrder
  }

  export type OrganizationAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    yearsExistence?: SortOrder
  }

  export type OrganizationMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    location?: SortOrder
    type?: SortOrder
    otherTypeDescription?: SortOrder
    isIndigenous?: SortOrder
    isWomenGroup?: SortOrder
    isYouthGroup?: SortOrder
    isDisabledGroup?: SortOrder
    yearsExistence?: SortOrder
    objectiveActivities?: SortOrder
    structureGovernance?: SortOrder
    legalStatus?: SortOrder
    previousExperience?: SortOrder
    pmfParticipation?: SortOrder
    pmfEngagementDesc?: SortOrder
  }

  export type OrganizationMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    location?: SortOrder
    type?: SortOrder
    otherTypeDescription?: SortOrder
    isIndigenous?: SortOrder
    isWomenGroup?: SortOrder
    isYouthGroup?: SortOrder
    isDisabledGroup?: SortOrder
    yearsExistence?: SortOrder
    objectiveActivities?: SortOrder
    structureGovernance?: SortOrder
    legalStatus?: SortOrder
    previousExperience?: SortOrder
    pmfParticipation?: SortOrder
    pmfEngagementDesc?: SortOrder
  }

  export type OrganizationSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    yearsExistence?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type OrganizationScalarRelationFilter = {
    is?: OrganizationWhereInput
    isNot?: OrganizationWhereInput
  }

  export type RiskListRelationFilter = {
    every?: RiskWhereInput
    some?: RiskWhereInput
    none?: RiskWhereInput
  }

  export type BudgetListRelationFilter = {
    every?: BudgetWhereInput
    some?: BudgetWhereInput
    none?: BudgetWhereInput
  }

  export type CofinancingListRelationFilter = {
    every?: CofinancingWhereInput
    some?: CofinancingWhereInput
    none?: CofinancingWhereInput
  }

  export type AttachmentListRelationFilter = {
    every?: AttachmentWhereInput
    some?: AttachmentWhereInput
    none?: AttachmentWhereInput
  }

  export type AnnexListRelationFilter = {
    every?: AnnexWhereInput
    some?: AnnexWhereInput
    none?: AnnexWhereInput
  }

  export type RiskOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BudgetOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CofinancingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AttachmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnnexOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectOrderByRelevanceInput = {
    fields: ProjectOrderByRelevanceFieldEnum | ProjectOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ProjectCountOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    strategicInitiative?: SortOrder
    interventionDomain?: SortOrder
    secondaryInitiatives?: SortOrder
    secondaryDomains?: SortOrder
    durationMonths?: SortOrder
    fundingRequested?: SortOrder
    summary?: SortOrder
    justification?: SortOrder
    objectives?: SortOrder
    outcomes?: SortOrder
    activities?: SortOrder
    implementationPlan?: SortOrder
    stakeholders?: SortOrder
    inclusionDetails?: SortOrder
    impactSustainability?: SortOrder
    innovation?: SortOrder
    knowledgeManagement?: SortOrder
    status?: SortOrder
    meritScore?: SortOrder
    submittedAt?: SortOrder
  }

  export type ProjectAvgOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    durationMonths?: SortOrder
    fundingRequested?: SortOrder
    meritScore?: SortOrder
  }

  export type ProjectMaxOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    strategicInitiative?: SortOrder
    interventionDomain?: SortOrder
    durationMonths?: SortOrder
    fundingRequested?: SortOrder
    summary?: SortOrder
    justification?: SortOrder
    implementationPlan?: SortOrder
    stakeholders?: SortOrder
    inclusionDetails?: SortOrder
    impactSustainability?: SortOrder
    innovation?: SortOrder
    knowledgeManagement?: SortOrder
    status?: SortOrder
    meritScore?: SortOrder
    submittedAt?: SortOrder
  }

  export type ProjectMinOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    strategicInitiative?: SortOrder
    interventionDomain?: SortOrder
    durationMonths?: SortOrder
    fundingRequested?: SortOrder
    summary?: SortOrder
    justification?: SortOrder
    implementationPlan?: SortOrder
    stakeholders?: SortOrder
    inclusionDetails?: SortOrder
    impactSustainability?: SortOrder
    innovation?: SortOrder
    knowledgeManagement?: SortOrder
    status?: SortOrder
    meritScore?: SortOrder
    submittedAt?: SortOrder
  }

  export type ProjectSumOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    durationMonths?: SortOrder
    fundingRequested?: SortOrder
    meritScore?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type ProjectScalarRelationFilter = {
    is?: ProjectWhereInput
    isNot?: ProjectWhereInput
  }

  export type RiskOrderByRelevanceInput = {
    fields: RiskOrderByRelevanceFieldEnum | RiskOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type RiskCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    description?: SortOrder
    mitigation?: SortOrder
    riskType?: SortOrder
  }

  export type RiskAvgOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
  }

  export type RiskMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    description?: SortOrder
    mitigation?: SortOrder
    riskType?: SortOrder
  }

  export type RiskMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    description?: SortOrder
    mitigation?: SortOrder
    riskType?: SortOrder
  }

  export type RiskSumOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
  }

  export type BudgetOrderByRelevanceInput = {
    fields: BudgetOrderByRelevanceFieldEnum | BudgetOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type BudgetCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    amountLocal?: SortOrder
    amountUsd?: SortOrder
    period?: SortOrder
  }

  export type BudgetAvgOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    amountLocal?: SortOrder
    amountUsd?: SortOrder
  }

  export type BudgetMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    amountLocal?: SortOrder
    amountUsd?: SortOrder
    period?: SortOrder
  }

  export type BudgetMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    amountLocal?: SortOrder
    amountUsd?: SortOrder
    period?: SortOrder
  }

  export type BudgetSumOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    amountLocal?: SortOrder
    amountUsd?: SortOrder
  }

  export type CofinancingOrderByRelevanceInput = {
    fields: CofinancingOrderByRelevanceFieldEnum | CofinancingOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type CofinancingCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    source?: SortOrder
    nature?: SortOrder
    amount?: SortOrder
  }

  export type CofinancingAvgOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    amount?: SortOrder
  }

  export type CofinancingMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    source?: SortOrder
    nature?: SortOrder
    amount?: SortOrder
  }

  export type CofinancingMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    source?: SortOrder
    nature?: SortOrder
    amount?: SortOrder
  }

  export type CofinancingSumOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    amount?: SortOrder
  }

  export type AttachmentOrderByRelevanceInput = {
    fields: AttachmentOrderByRelevanceFieldEnum | AttachmentOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type AttachmentCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    fileName?: SortOrder
    filePath?: SortOrder
    type?: SortOrder
    uploadedAt?: SortOrder
  }

  export type AttachmentAvgOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
  }

  export type AttachmentMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    fileName?: SortOrder
    filePath?: SortOrder
    type?: SortOrder
    uploadedAt?: SortOrder
  }

  export type AttachmentMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    fileName?: SortOrder
    filePath?: SortOrder
    type?: SortOrder
    uploadedAt?: SortOrder
  }

  export type AttachmentSumOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
  }

  export type AnnexOrderByRelevanceInput = {
    fields: AnnexOrderByRelevanceFieldEnum | AnnexOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type AnnexCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    annexType?: SortOrder
    content?: SortOrder
  }

  export type AnnexAvgOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
  }

  export type AnnexMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    annexType?: SortOrder
  }

  export type AnnexMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    annexType?: SortOrder
  }

  export type AnnexSumOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
  }

  export type OrganizationCreateNestedOneWithoutUserInput = {
    create?: XOR<OrganizationCreateWithoutUserInput, OrganizationUncheckedCreateWithoutUserInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutUserInput
    connect?: OrganizationWhereUniqueInput
  }

  export type OrganizationUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<OrganizationCreateWithoutUserInput, OrganizationUncheckedCreateWithoutUserInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutUserInput
    connect?: OrganizationWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type OrganizationUpdateOneWithoutUserNestedInput = {
    create?: XOR<OrganizationCreateWithoutUserInput, OrganizationUncheckedCreateWithoutUserInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutUserInput
    upsert?: OrganizationUpsertWithoutUserInput
    disconnect?: OrganizationWhereInput | boolean
    delete?: OrganizationWhereInput | boolean
    connect?: OrganizationWhereUniqueInput
    update?: XOR<XOR<OrganizationUpdateToOneWithWhereWithoutUserInput, OrganizationUpdateWithoutUserInput>, OrganizationUncheckedUpdateWithoutUserInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type OrganizationUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<OrganizationCreateWithoutUserInput, OrganizationUncheckedCreateWithoutUserInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutUserInput
    upsert?: OrganizationUpsertWithoutUserInput
    disconnect?: OrganizationWhereInput | boolean
    delete?: OrganizationWhereInput | boolean
    connect?: OrganizationWhereUniqueInput
    update?: XOR<XOR<OrganizationUpdateToOneWithWhereWithoutUserInput, OrganizationUpdateWithoutUserInput>, OrganizationUncheckedUpdateWithoutUserInput>
  }

  export type UserCreateNestedOneWithoutOrganizationInput = {
    create?: XOR<UserCreateWithoutOrganizationInput, UserUncheckedCreateWithoutOrganizationInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrganizationInput
    connect?: UserWhereUniqueInput
  }

  export type ProjectCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<ProjectCreateWithoutOrganizationInput, ProjectUncheckedCreateWithoutOrganizationInput> | ProjectCreateWithoutOrganizationInput[] | ProjectUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutOrganizationInput | ProjectCreateOrConnectWithoutOrganizationInput[]
    createMany?: ProjectCreateManyOrganizationInputEnvelope
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
  }

  export type ProjectUncheckedCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<ProjectCreateWithoutOrganizationInput, ProjectUncheckedCreateWithoutOrganizationInput> | ProjectCreateWithoutOrganizationInput[] | ProjectUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutOrganizationInput | ProjectCreateOrConnectWithoutOrganizationInput[]
    createMany?: ProjectCreateManyOrganizationInputEnvelope
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserUpdateOneRequiredWithoutOrganizationNestedInput = {
    create?: XOR<UserCreateWithoutOrganizationInput, UserUncheckedCreateWithoutOrganizationInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrganizationInput
    upsert?: UserUpsertWithoutOrganizationInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutOrganizationInput, UserUpdateWithoutOrganizationInput>, UserUncheckedUpdateWithoutOrganizationInput>
  }

  export type ProjectUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<ProjectCreateWithoutOrganizationInput, ProjectUncheckedCreateWithoutOrganizationInput> | ProjectCreateWithoutOrganizationInput[] | ProjectUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutOrganizationInput | ProjectCreateOrConnectWithoutOrganizationInput[]
    upsert?: ProjectUpsertWithWhereUniqueWithoutOrganizationInput | ProjectUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: ProjectCreateManyOrganizationInputEnvelope
    set?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    disconnect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    delete?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    update?: ProjectUpdateWithWhereUniqueWithoutOrganizationInput | ProjectUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: ProjectUpdateManyWithWhereWithoutOrganizationInput | ProjectUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
  }

  export type ProjectUncheckedUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<ProjectCreateWithoutOrganizationInput, ProjectUncheckedCreateWithoutOrganizationInput> | ProjectCreateWithoutOrganizationInput[] | ProjectUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutOrganizationInput | ProjectCreateOrConnectWithoutOrganizationInput[]
    upsert?: ProjectUpsertWithWhereUniqueWithoutOrganizationInput | ProjectUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: ProjectCreateManyOrganizationInputEnvelope
    set?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    disconnect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    delete?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    update?: ProjectUpdateWithWhereUniqueWithoutOrganizationInput | ProjectUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: ProjectUpdateManyWithWhereWithoutOrganizationInput | ProjectUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
  }

  export type OrganizationCreateNestedOneWithoutProjectsInput = {
    create?: XOR<OrganizationCreateWithoutProjectsInput, OrganizationUncheckedCreateWithoutProjectsInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutProjectsInput
    connect?: OrganizationWhereUniqueInput
  }

  export type RiskCreateNestedManyWithoutProjectInput = {
    create?: XOR<RiskCreateWithoutProjectInput, RiskUncheckedCreateWithoutProjectInput> | RiskCreateWithoutProjectInput[] | RiskUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: RiskCreateOrConnectWithoutProjectInput | RiskCreateOrConnectWithoutProjectInput[]
    createMany?: RiskCreateManyProjectInputEnvelope
    connect?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
  }

  export type BudgetCreateNestedManyWithoutProjectInput = {
    create?: XOR<BudgetCreateWithoutProjectInput, BudgetUncheckedCreateWithoutProjectInput> | BudgetCreateWithoutProjectInput[] | BudgetUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: BudgetCreateOrConnectWithoutProjectInput | BudgetCreateOrConnectWithoutProjectInput[]
    createMany?: BudgetCreateManyProjectInputEnvelope
    connect?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
  }

  export type CofinancingCreateNestedManyWithoutProjectInput = {
    create?: XOR<CofinancingCreateWithoutProjectInput, CofinancingUncheckedCreateWithoutProjectInput> | CofinancingCreateWithoutProjectInput[] | CofinancingUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CofinancingCreateOrConnectWithoutProjectInput | CofinancingCreateOrConnectWithoutProjectInput[]
    createMany?: CofinancingCreateManyProjectInputEnvelope
    connect?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
  }

  export type AttachmentCreateNestedManyWithoutProjectInput = {
    create?: XOR<AttachmentCreateWithoutProjectInput, AttachmentUncheckedCreateWithoutProjectInput> | AttachmentCreateWithoutProjectInput[] | AttachmentUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AttachmentCreateOrConnectWithoutProjectInput | AttachmentCreateOrConnectWithoutProjectInput[]
    createMany?: AttachmentCreateManyProjectInputEnvelope
    connect?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
  }

  export type AnnexCreateNestedManyWithoutProjectInput = {
    create?: XOR<AnnexCreateWithoutProjectInput, AnnexUncheckedCreateWithoutProjectInput> | AnnexCreateWithoutProjectInput[] | AnnexUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AnnexCreateOrConnectWithoutProjectInput | AnnexCreateOrConnectWithoutProjectInput[]
    createMany?: AnnexCreateManyProjectInputEnvelope
    connect?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
  }

  export type RiskUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<RiskCreateWithoutProjectInput, RiskUncheckedCreateWithoutProjectInput> | RiskCreateWithoutProjectInput[] | RiskUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: RiskCreateOrConnectWithoutProjectInput | RiskCreateOrConnectWithoutProjectInput[]
    createMany?: RiskCreateManyProjectInputEnvelope
    connect?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
  }

  export type BudgetUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<BudgetCreateWithoutProjectInput, BudgetUncheckedCreateWithoutProjectInput> | BudgetCreateWithoutProjectInput[] | BudgetUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: BudgetCreateOrConnectWithoutProjectInput | BudgetCreateOrConnectWithoutProjectInput[]
    createMany?: BudgetCreateManyProjectInputEnvelope
    connect?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
  }

  export type CofinancingUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<CofinancingCreateWithoutProjectInput, CofinancingUncheckedCreateWithoutProjectInput> | CofinancingCreateWithoutProjectInput[] | CofinancingUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CofinancingCreateOrConnectWithoutProjectInput | CofinancingCreateOrConnectWithoutProjectInput[]
    createMany?: CofinancingCreateManyProjectInputEnvelope
    connect?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
  }

  export type AttachmentUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<AttachmentCreateWithoutProjectInput, AttachmentUncheckedCreateWithoutProjectInput> | AttachmentCreateWithoutProjectInput[] | AttachmentUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AttachmentCreateOrConnectWithoutProjectInput | AttachmentCreateOrConnectWithoutProjectInput[]
    createMany?: AttachmentCreateManyProjectInputEnvelope
    connect?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
  }

  export type AnnexUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<AnnexCreateWithoutProjectInput, AnnexUncheckedCreateWithoutProjectInput> | AnnexCreateWithoutProjectInput[] | AnnexUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AnnexCreateOrConnectWithoutProjectInput | AnnexCreateOrConnectWithoutProjectInput[]
    createMany?: AnnexCreateManyProjectInputEnvelope
    connect?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type OrganizationUpdateOneRequiredWithoutProjectsNestedInput = {
    create?: XOR<OrganizationCreateWithoutProjectsInput, OrganizationUncheckedCreateWithoutProjectsInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutProjectsInput
    upsert?: OrganizationUpsertWithoutProjectsInput
    connect?: OrganizationWhereUniqueInput
    update?: XOR<XOR<OrganizationUpdateToOneWithWhereWithoutProjectsInput, OrganizationUpdateWithoutProjectsInput>, OrganizationUncheckedUpdateWithoutProjectsInput>
  }

  export type RiskUpdateManyWithoutProjectNestedInput = {
    create?: XOR<RiskCreateWithoutProjectInput, RiskUncheckedCreateWithoutProjectInput> | RiskCreateWithoutProjectInput[] | RiskUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: RiskCreateOrConnectWithoutProjectInput | RiskCreateOrConnectWithoutProjectInput[]
    upsert?: RiskUpsertWithWhereUniqueWithoutProjectInput | RiskUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: RiskCreateManyProjectInputEnvelope
    set?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
    disconnect?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
    delete?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
    connect?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
    update?: RiskUpdateWithWhereUniqueWithoutProjectInput | RiskUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: RiskUpdateManyWithWhereWithoutProjectInput | RiskUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: RiskScalarWhereInput | RiskScalarWhereInput[]
  }

  export type BudgetUpdateManyWithoutProjectNestedInput = {
    create?: XOR<BudgetCreateWithoutProjectInput, BudgetUncheckedCreateWithoutProjectInput> | BudgetCreateWithoutProjectInput[] | BudgetUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: BudgetCreateOrConnectWithoutProjectInput | BudgetCreateOrConnectWithoutProjectInput[]
    upsert?: BudgetUpsertWithWhereUniqueWithoutProjectInput | BudgetUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: BudgetCreateManyProjectInputEnvelope
    set?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
    disconnect?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
    delete?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
    connect?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
    update?: BudgetUpdateWithWhereUniqueWithoutProjectInput | BudgetUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: BudgetUpdateManyWithWhereWithoutProjectInput | BudgetUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: BudgetScalarWhereInput | BudgetScalarWhereInput[]
  }

  export type CofinancingUpdateManyWithoutProjectNestedInput = {
    create?: XOR<CofinancingCreateWithoutProjectInput, CofinancingUncheckedCreateWithoutProjectInput> | CofinancingCreateWithoutProjectInput[] | CofinancingUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CofinancingCreateOrConnectWithoutProjectInput | CofinancingCreateOrConnectWithoutProjectInput[]
    upsert?: CofinancingUpsertWithWhereUniqueWithoutProjectInput | CofinancingUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: CofinancingCreateManyProjectInputEnvelope
    set?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
    disconnect?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
    delete?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
    connect?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
    update?: CofinancingUpdateWithWhereUniqueWithoutProjectInput | CofinancingUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: CofinancingUpdateManyWithWhereWithoutProjectInput | CofinancingUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: CofinancingScalarWhereInput | CofinancingScalarWhereInput[]
  }

  export type AttachmentUpdateManyWithoutProjectNestedInput = {
    create?: XOR<AttachmentCreateWithoutProjectInput, AttachmentUncheckedCreateWithoutProjectInput> | AttachmentCreateWithoutProjectInput[] | AttachmentUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AttachmentCreateOrConnectWithoutProjectInput | AttachmentCreateOrConnectWithoutProjectInput[]
    upsert?: AttachmentUpsertWithWhereUniqueWithoutProjectInput | AttachmentUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: AttachmentCreateManyProjectInputEnvelope
    set?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
    disconnect?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
    delete?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
    connect?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
    update?: AttachmentUpdateWithWhereUniqueWithoutProjectInput | AttachmentUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: AttachmentUpdateManyWithWhereWithoutProjectInput | AttachmentUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: AttachmentScalarWhereInput | AttachmentScalarWhereInput[]
  }

  export type AnnexUpdateManyWithoutProjectNestedInput = {
    create?: XOR<AnnexCreateWithoutProjectInput, AnnexUncheckedCreateWithoutProjectInput> | AnnexCreateWithoutProjectInput[] | AnnexUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AnnexCreateOrConnectWithoutProjectInput | AnnexCreateOrConnectWithoutProjectInput[]
    upsert?: AnnexUpsertWithWhereUniqueWithoutProjectInput | AnnexUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: AnnexCreateManyProjectInputEnvelope
    set?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
    disconnect?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
    delete?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
    connect?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
    update?: AnnexUpdateWithWhereUniqueWithoutProjectInput | AnnexUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: AnnexUpdateManyWithWhereWithoutProjectInput | AnnexUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: AnnexScalarWhereInput | AnnexScalarWhereInput[]
  }

  export type RiskUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<RiskCreateWithoutProjectInput, RiskUncheckedCreateWithoutProjectInput> | RiskCreateWithoutProjectInput[] | RiskUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: RiskCreateOrConnectWithoutProjectInput | RiskCreateOrConnectWithoutProjectInput[]
    upsert?: RiskUpsertWithWhereUniqueWithoutProjectInput | RiskUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: RiskCreateManyProjectInputEnvelope
    set?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
    disconnect?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
    delete?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
    connect?: RiskWhereUniqueInput | RiskWhereUniqueInput[]
    update?: RiskUpdateWithWhereUniqueWithoutProjectInput | RiskUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: RiskUpdateManyWithWhereWithoutProjectInput | RiskUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: RiskScalarWhereInput | RiskScalarWhereInput[]
  }

  export type BudgetUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<BudgetCreateWithoutProjectInput, BudgetUncheckedCreateWithoutProjectInput> | BudgetCreateWithoutProjectInput[] | BudgetUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: BudgetCreateOrConnectWithoutProjectInput | BudgetCreateOrConnectWithoutProjectInput[]
    upsert?: BudgetUpsertWithWhereUniqueWithoutProjectInput | BudgetUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: BudgetCreateManyProjectInputEnvelope
    set?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
    disconnect?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
    delete?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
    connect?: BudgetWhereUniqueInput | BudgetWhereUniqueInput[]
    update?: BudgetUpdateWithWhereUniqueWithoutProjectInput | BudgetUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: BudgetUpdateManyWithWhereWithoutProjectInput | BudgetUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: BudgetScalarWhereInput | BudgetScalarWhereInput[]
  }

  export type CofinancingUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<CofinancingCreateWithoutProjectInput, CofinancingUncheckedCreateWithoutProjectInput> | CofinancingCreateWithoutProjectInput[] | CofinancingUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CofinancingCreateOrConnectWithoutProjectInput | CofinancingCreateOrConnectWithoutProjectInput[]
    upsert?: CofinancingUpsertWithWhereUniqueWithoutProjectInput | CofinancingUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: CofinancingCreateManyProjectInputEnvelope
    set?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
    disconnect?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
    delete?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
    connect?: CofinancingWhereUniqueInput | CofinancingWhereUniqueInput[]
    update?: CofinancingUpdateWithWhereUniqueWithoutProjectInput | CofinancingUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: CofinancingUpdateManyWithWhereWithoutProjectInput | CofinancingUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: CofinancingScalarWhereInput | CofinancingScalarWhereInput[]
  }

  export type AttachmentUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<AttachmentCreateWithoutProjectInput, AttachmentUncheckedCreateWithoutProjectInput> | AttachmentCreateWithoutProjectInput[] | AttachmentUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AttachmentCreateOrConnectWithoutProjectInput | AttachmentCreateOrConnectWithoutProjectInput[]
    upsert?: AttachmentUpsertWithWhereUniqueWithoutProjectInput | AttachmentUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: AttachmentCreateManyProjectInputEnvelope
    set?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
    disconnect?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
    delete?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
    connect?: AttachmentWhereUniqueInput | AttachmentWhereUniqueInput[]
    update?: AttachmentUpdateWithWhereUniqueWithoutProjectInput | AttachmentUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: AttachmentUpdateManyWithWhereWithoutProjectInput | AttachmentUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: AttachmentScalarWhereInput | AttachmentScalarWhereInput[]
  }

  export type AnnexUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<AnnexCreateWithoutProjectInput, AnnexUncheckedCreateWithoutProjectInput> | AnnexCreateWithoutProjectInput[] | AnnexUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: AnnexCreateOrConnectWithoutProjectInput | AnnexCreateOrConnectWithoutProjectInput[]
    upsert?: AnnexUpsertWithWhereUniqueWithoutProjectInput | AnnexUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: AnnexCreateManyProjectInputEnvelope
    set?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
    disconnect?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
    delete?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
    connect?: AnnexWhereUniqueInput | AnnexWhereUniqueInput[]
    update?: AnnexUpdateWithWhereUniqueWithoutProjectInput | AnnexUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: AnnexUpdateManyWithWhereWithoutProjectInput | AnnexUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: AnnexScalarWhereInput | AnnexScalarWhereInput[]
  }

  export type ProjectCreateNestedOneWithoutRisksInput = {
    create?: XOR<ProjectCreateWithoutRisksInput, ProjectUncheckedCreateWithoutRisksInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutRisksInput
    connect?: ProjectWhereUniqueInput
  }

  export type ProjectUpdateOneRequiredWithoutRisksNestedInput = {
    create?: XOR<ProjectCreateWithoutRisksInput, ProjectUncheckedCreateWithoutRisksInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutRisksInput
    upsert?: ProjectUpsertWithoutRisksInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutRisksInput, ProjectUpdateWithoutRisksInput>, ProjectUncheckedUpdateWithoutRisksInput>
  }

  export type ProjectCreateNestedOneWithoutBudgetsInput = {
    create?: XOR<ProjectCreateWithoutBudgetsInput, ProjectUncheckedCreateWithoutBudgetsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutBudgetsInput
    connect?: ProjectWhereUniqueInput
  }

  export type ProjectUpdateOneRequiredWithoutBudgetsNestedInput = {
    create?: XOR<ProjectCreateWithoutBudgetsInput, ProjectUncheckedCreateWithoutBudgetsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutBudgetsInput
    upsert?: ProjectUpsertWithoutBudgetsInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutBudgetsInput, ProjectUpdateWithoutBudgetsInput>, ProjectUncheckedUpdateWithoutBudgetsInput>
  }

  export type ProjectCreateNestedOneWithoutCofinancingsInput = {
    create?: XOR<ProjectCreateWithoutCofinancingsInput, ProjectUncheckedCreateWithoutCofinancingsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutCofinancingsInput
    connect?: ProjectWhereUniqueInput
  }

  export type ProjectUpdateOneRequiredWithoutCofinancingsNestedInput = {
    create?: XOR<ProjectCreateWithoutCofinancingsInput, ProjectUncheckedCreateWithoutCofinancingsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutCofinancingsInput
    upsert?: ProjectUpsertWithoutCofinancingsInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutCofinancingsInput, ProjectUpdateWithoutCofinancingsInput>, ProjectUncheckedUpdateWithoutCofinancingsInput>
  }

  export type ProjectCreateNestedOneWithoutAttachmentsInput = {
    create?: XOR<ProjectCreateWithoutAttachmentsInput, ProjectUncheckedCreateWithoutAttachmentsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutAttachmentsInput
    connect?: ProjectWhereUniqueInput
  }

  export type ProjectUpdateOneRequiredWithoutAttachmentsNestedInput = {
    create?: XOR<ProjectCreateWithoutAttachmentsInput, ProjectUncheckedCreateWithoutAttachmentsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutAttachmentsInput
    upsert?: ProjectUpsertWithoutAttachmentsInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutAttachmentsInput, ProjectUpdateWithoutAttachmentsInput>, ProjectUncheckedUpdateWithoutAttachmentsInput>
  }

  export type ProjectCreateNestedOneWithoutAnnexesInput = {
    create?: XOR<ProjectCreateWithoutAnnexesInput, ProjectUncheckedCreateWithoutAnnexesInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutAnnexesInput
    connect?: ProjectWhereUniqueInput
  }

  export type ProjectUpdateOneRequiredWithoutAnnexesNestedInput = {
    create?: XOR<ProjectCreateWithoutAnnexesInput, ProjectUncheckedCreateWithoutAnnexesInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutAnnexesInput
    upsert?: ProjectUpsertWithoutAnnexesInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutAnnexesInput, ProjectUpdateWithoutAnnexesInput>, ProjectUncheckedUpdateWithoutAnnexesInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type OrganizationCreateWithoutUserInput = {
    name: string
    location?: string | null
    type: string
    otherTypeDescription?: string | null
    isIndigenous?: boolean
    isWomenGroup?: boolean
    isYouthGroup?: boolean
    isDisabledGroup?: boolean
    yearsExistence?: number | null
    objectiveActivities?: string | null
    structureGovernance?: string | null
    legalStatus?: string | null
    previousExperience?: string | null
    pmfParticipation?: boolean
    pmfEngagementDesc?: string | null
    projects?: ProjectCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationUncheckedCreateWithoutUserInput = {
    id?: number
    name: string
    location?: string | null
    type: string
    otherTypeDescription?: string | null
    isIndigenous?: boolean
    isWomenGroup?: boolean
    isYouthGroup?: boolean
    isDisabledGroup?: boolean
    yearsExistence?: number | null
    objectiveActivities?: string | null
    structureGovernance?: string | null
    legalStatus?: string | null
    previousExperience?: string | null
    pmfParticipation?: boolean
    pmfEngagementDesc?: string | null
    projects?: ProjectUncheckedCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationCreateOrConnectWithoutUserInput = {
    where: OrganizationWhereUniqueInput
    create: XOR<OrganizationCreateWithoutUserInput, OrganizationUncheckedCreateWithoutUserInput>
  }

  export type OrganizationUpsertWithoutUserInput = {
    update: XOR<OrganizationUpdateWithoutUserInput, OrganizationUncheckedUpdateWithoutUserInput>
    create: XOR<OrganizationCreateWithoutUserInput, OrganizationUncheckedCreateWithoutUserInput>
    where?: OrganizationWhereInput
  }

  export type OrganizationUpdateToOneWithWhereWithoutUserInput = {
    where?: OrganizationWhereInput
    data: XOR<OrganizationUpdateWithoutUserInput, OrganizationUncheckedUpdateWithoutUserInput>
  }

  export type OrganizationUpdateWithoutUserInput = {
    name?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    otherTypeDescription?: NullableStringFieldUpdateOperationsInput | string | null
    isIndigenous?: BoolFieldUpdateOperationsInput | boolean
    isWomenGroup?: BoolFieldUpdateOperationsInput | boolean
    isYouthGroup?: BoolFieldUpdateOperationsInput | boolean
    isDisabledGroup?: BoolFieldUpdateOperationsInput | boolean
    yearsExistence?: NullableIntFieldUpdateOperationsInput | number | null
    objectiveActivities?: NullableStringFieldUpdateOperationsInput | string | null
    structureGovernance?: NullableStringFieldUpdateOperationsInput | string | null
    legalStatus?: NullableStringFieldUpdateOperationsInput | string | null
    previousExperience?: NullableStringFieldUpdateOperationsInput | string | null
    pmfParticipation?: BoolFieldUpdateOperationsInput | boolean
    pmfEngagementDesc?: NullableStringFieldUpdateOperationsInput | string | null
    projects?: ProjectUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    otherTypeDescription?: NullableStringFieldUpdateOperationsInput | string | null
    isIndigenous?: BoolFieldUpdateOperationsInput | boolean
    isWomenGroup?: BoolFieldUpdateOperationsInput | boolean
    isYouthGroup?: BoolFieldUpdateOperationsInput | boolean
    isDisabledGroup?: BoolFieldUpdateOperationsInput | boolean
    yearsExistence?: NullableIntFieldUpdateOperationsInput | number | null
    objectiveActivities?: NullableStringFieldUpdateOperationsInput | string | null
    structureGovernance?: NullableStringFieldUpdateOperationsInput | string | null
    legalStatus?: NullableStringFieldUpdateOperationsInput | string | null
    previousExperience?: NullableStringFieldUpdateOperationsInput | string | null
    pmfParticipation?: BoolFieldUpdateOperationsInput | boolean
    pmfEngagementDesc?: NullableStringFieldUpdateOperationsInput | string | null
    projects?: ProjectUncheckedUpdateManyWithoutOrganizationNestedInput
  }

  export type UserCreateWithoutOrganizationInput = {
    email: string
    password: string
    role?: string
    createdAt?: Date | string
    resetToken?: string | null
    resetTokenExpiry?: Date | string | null
  }

  export type UserUncheckedCreateWithoutOrganizationInput = {
    id?: number
    email: string
    password: string
    role?: string
    createdAt?: Date | string
    resetToken?: string | null
    resetTokenExpiry?: Date | string | null
  }

  export type UserCreateOrConnectWithoutOrganizationInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutOrganizationInput, UserUncheckedCreateWithoutOrganizationInput>
  }

  export type ProjectCreateWithoutOrganizationInput = {
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    risks?: RiskCreateNestedManyWithoutProjectInput
    budgets?: BudgetCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingCreateNestedManyWithoutProjectInput
    attachments?: AttachmentCreateNestedManyWithoutProjectInput
    annexes?: AnnexCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutOrganizationInput = {
    id?: number
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    risks?: RiskUncheckedCreateNestedManyWithoutProjectInput
    budgets?: BudgetUncheckedCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingUncheckedCreateNestedManyWithoutProjectInput
    attachments?: AttachmentUncheckedCreateNestedManyWithoutProjectInput
    annexes?: AnnexUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutOrganizationInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutOrganizationInput, ProjectUncheckedCreateWithoutOrganizationInput>
  }

  export type ProjectCreateManyOrganizationInputEnvelope = {
    data: ProjectCreateManyOrganizationInput | ProjectCreateManyOrganizationInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutOrganizationInput = {
    update: XOR<UserUpdateWithoutOrganizationInput, UserUncheckedUpdateWithoutOrganizationInput>
    create: XOR<UserCreateWithoutOrganizationInput, UserUncheckedCreateWithoutOrganizationInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutOrganizationInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutOrganizationInput, UserUncheckedUpdateWithoutOrganizationInput>
  }

  export type UserUpdateWithoutOrganizationInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resetToken?: NullableStringFieldUpdateOperationsInput | string | null
    resetTokenExpiry?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateWithoutOrganizationInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resetToken?: NullableStringFieldUpdateOperationsInput | string | null
    resetTokenExpiry?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ProjectUpsertWithWhereUniqueWithoutOrganizationInput = {
    where: ProjectWhereUniqueInput
    update: XOR<ProjectUpdateWithoutOrganizationInput, ProjectUncheckedUpdateWithoutOrganizationInput>
    create: XOR<ProjectCreateWithoutOrganizationInput, ProjectUncheckedCreateWithoutOrganizationInput>
  }

  export type ProjectUpdateWithWhereUniqueWithoutOrganizationInput = {
    where: ProjectWhereUniqueInput
    data: XOR<ProjectUpdateWithoutOrganizationInput, ProjectUncheckedUpdateWithoutOrganizationInput>
  }

  export type ProjectUpdateManyWithWhereWithoutOrganizationInput = {
    where: ProjectScalarWhereInput
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyWithoutOrganizationInput>
  }

  export type ProjectScalarWhereInput = {
    AND?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
    OR?: ProjectScalarWhereInput[]
    NOT?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
    id?: IntFilter<"Project"> | number
    organizationId?: IntFilter<"Project"> | number
    strategicInitiative?: StringNullableFilter<"Project"> | string | null
    interventionDomain?: StringNullableFilter<"Project"> | string | null
    secondaryInitiatives?: JsonNullableFilter<"Project">
    secondaryDomains?: JsonNullableFilter<"Project">
    durationMonths?: IntNullableFilter<"Project"> | number | null
    fundingRequested?: FloatNullableFilter<"Project"> | number | null
    summary?: StringNullableFilter<"Project"> | string | null
    justification?: StringNullableFilter<"Project"> | string | null
    objectives?: JsonNullableFilter<"Project">
    outcomes?: JsonNullableFilter<"Project">
    activities?: JsonNullableFilter<"Project">
    implementationPlan?: StringNullableFilter<"Project"> | string | null
    stakeholders?: StringNullableFilter<"Project"> | string | null
    inclusionDetails?: StringNullableFilter<"Project"> | string | null
    impactSustainability?: StringNullableFilter<"Project"> | string | null
    innovation?: StringNullableFilter<"Project"> | string | null
    knowledgeManagement?: StringNullableFilter<"Project"> | string | null
    status?: StringFilter<"Project"> | string
    meritScore?: IntFilter<"Project"> | number
    submittedAt?: DateTimeNullableFilter<"Project"> | Date | string | null
  }

  export type OrganizationCreateWithoutProjectsInput = {
    name: string
    location?: string | null
    type: string
    otherTypeDescription?: string | null
    isIndigenous?: boolean
    isWomenGroup?: boolean
    isYouthGroup?: boolean
    isDisabledGroup?: boolean
    yearsExistence?: number | null
    objectiveActivities?: string | null
    structureGovernance?: string | null
    legalStatus?: string | null
    previousExperience?: string | null
    pmfParticipation?: boolean
    pmfEngagementDesc?: string | null
    user: UserCreateNestedOneWithoutOrganizationInput
  }

  export type OrganizationUncheckedCreateWithoutProjectsInput = {
    id?: number
    userId: number
    name: string
    location?: string | null
    type: string
    otherTypeDescription?: string | null
    isIndigenous?: boolean
    isWomenGroup?: boolean
    isYouthGroup?: boolean
    isDisabledGroup?: boolean
    yearsExistence?: number | null
    objectiveActivities?: string | null
    structureGovernance?: string | null
    legalStatus?: string | null
    previousExperience?: string | null
    pmfParticipation?: boolean
    pmfEngagementDesc?: string | null
  }

  export type OrganizationCreateOrConnectWithoutProjectsInput = {
    where: OrganizationWhereUniqueInput
    create: XOR<OrganizationCreateWithoutProjectsInput, OrganizationUncheckedCreateWithoutProjectsInput>
  }

  export type RiskCreateWithoutProjectInput = {
    description?: string | null
    mitigation?: string | null
    riskType?: string | null
  }

  export type RiskUncheckedCreateWithoutProjectInput = {
    id?: number
    description?: string | null
    mitigation?: string | null
    riskType?: string | null
  }

  export type RiskCreateOrConnectWithoutProjectInput = {
    where: RiskWhereUniqueInput
    create: XOR<RiskCreateWithoutProjectInput, RiskUncheckedCreateWithoutProjectInput>
  }

  export type RiskCreateManyProjectInputEnvelope = {
    data: RiskCreateManyProjectInput | RiskCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type BudgetCreateWithoutProjectInput = {
    category?: string | null
    amountLocal?: number | null
    amountUsd?: number | null
    period?: string | null
  }

  export type BudgetUncheckedCreateWithoutProjectInput = {
    id?: number
    category?: string | null
    amountLocal?: number | null
    amountUsd?: number | null
    period?: string | null
  }

  export type BudgetCreateOrConnectWithoutProjectInput = {
    where: BudgetWhereUniqueInput
    create: XOR<BudgetCreateWithoutProjectInput, BudgetUncheckedCreateWithoutProjectInput>
  }

  export type BudgetCreateManyProjectInputEnvelope = {
    data: BudgetCreateManyProjectInput | BudgetCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type CofinancingCreateWithoutProjectInput = {
    source?: string | null
    nature?: string | null
    amount?: number | null
  }

  export type CofinancingUncheckedCreateWithoutProjectInput = {
    id?: number
    source?: string | null
    nature?: string | null
    amount?: number | null
  }

  export type CofinancingCreateOrConnectWithoutProjectInput = {
    where: CofinancingWhereUniqueInput
    create: XOR<CofinancingCreateWithoutProjectInput, CofinancingUncheckedCreateWithoutProjectInput>
  }

  export type CofinancingCreateManyProjectInputEnvelope = {
    data: CofinancingCreateManyProjectInput | CofinancingCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type AttachmentCreateWithoutProjectInput = {
    fileName?: string | null
    filePath?: string | null
    type?: string | null
    uploadedAt?: Date | string
  }

  export type AttachmentUncheckedCreateWithoutProjectInput = {
    id?: number
    fileName?: string | null
    filePath?: string | null
    type?: string | null
    uploadedAt?: Date | string
  }

  export type AttachmentCreateOrConnectWithoutProjectInput = {
    where: AttachmentWhereUniqueInput
    create: XOR<AttachmentCreateWithoutProjectInput, AttachmentUncheckedCreateWithoutProjectInput>
  }

  export type AttachmentCreateManyProjectInputEnvelope = {
    data: AttachmentCreateManyProjectInput | AttachmentCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type AnnexCreateWithoutProjectInput = {
    annexType: string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type AnnexUncheckedCreateWithoutProjectInput = {
    id?: number
    annexType: string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type AnnexCreateOrConnectWithoutProjectInput = {
    where: AnnexWhereUniqueInput
    create: XOR<AnnexCreateWithoutProjectInput, AnnexUncheckedCreateWithoutProjectInput>
  }

  export type AnnexCreateManyProjectInputEnvelope = {
    data: AnnexCreateManyProjectInput | AnnexCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type OrganizationUpsertWithoutProjectsInput = {
    update: XOR<OrganizationUpdateWithoutProjectsInput, OrganizationUncheckedUpdateWithoutProjectsInput>
    create: XOR<OrganizationCreateWithoutProjectsInput, OrganizationUncheckedCreateWithoutProjectsInput>
    where?: OrganizationWhereInput
  }

  export type OrganizationUpdateToOneWithWhereWithoutProjectsInput = {
    where?: OrganizationWhereInput
    data: XOR<OrganizationUpdateWithoutProjectsInput, OrganizationUncheckedUpdateWithoutProjectsInput>
  }

  export type OrganizationUpdateWithoutProjectsInput = {
    name?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    otherTypeDescription?: NullableStringFieldUpdateOperationsInput | string | null
    isIndigenous?: BoolFieldUpdateOperationsInput | boolean
    isWomenGroup?: BoolFieldUpdateOperationsInput | boolean
    isYouthGroup?: BoolFieldUpdateOperationsInput | boolean
    isDisabledGroup?: BoolFieldUpdateOperationsInput | boolean
    yearsExistence?: NullableIntFieldUpdateOperationsInput | number | null
    objectiveActivities?: NullableStringFieldUpdateOperationsInput | string | null
    structureGovernance?: NullableStringFieldUpdateOperationsInput | string | null
    legalStatus?: NullableStringFieldUpdateOperationsInput | string | null
    previousExperience?: NullableStringFieldUpdateOperationsInput | string | null
    pmfParticipation?: BoolFieldUpdateOperationsInput | boolean
    pmfEngagementDesc?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutOrganizationNestedInput
  }

  export type OrganizationUncheckedUpdateWithoutProjectsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    otherTypeDescription?: NullableStringFieldUpdateOperationsInput | string | null
    isIndigenous?: BoolFieldUpdateOperationsInput | boolean
    isWomenGroup?: BoolFieldUpdateOperationsInput | boolean
    isYouthGroup?: BoolFieldUpdateOperationsInput | boolean
    isDisabledGroup?: BoolFieldUpdateOperationsInput | boolean
    yearsExistence?: NullableIntFieldUpdateOperationsInput | number | null
    objectiveActivities?: NullableStringFieldUpdateOperationsInput | string | null
    structureGovernance?: NullableStringFieldUpdateOperationsInput | string | null
    legalStatus?: NullableStringFieldUpdateOperationsInput | string | null
    previousExperience?: NullableStringFieldUpdateOperationsInput | string | null
    pmfParticipation?: BoolFieldUpdateOperationsInput | boolean
    pmfEngagementDesc?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RiskUpsertWithWhereUniqueWithoutProjectInput = {
    where: RiskWhereUniqueInput
    update: XOR<RiskUpdateWithoutProjectInput, RiskUncheckedUpdateWithoutProjectInput>
    create: XOR<RiskCreateWithoutProjectInput, RiskUncheckedCreateWithoutProjectInput>
  }

  export type RiskUpdateWithWhereUniqueWithoutProjectInput = {
    where: RiskWhereUniqueInput
    data: XOR<RiskUpdateWithoutProjectInput, RiskUncheckedUpdateWithoutProjectInput>
  }

  export type RiskUpdateManyWithWhereWithoutProjectInput = {
    where: RiskScalarWhereInput
    data: XOR<RiskUpdateManyMutationInput, RiskUncheckedUpdateManyWithoutProjectInput>
  }

  export type RiskScalarWhereInput = {
    AND?: RiskScalarWhereInput | RiskScalarWhereInput[]
    OR?: RiskScalarWhereInput[]
    NOT?: RiskScalarWhereInput | RiskScalarWhereInput[]
    id?: IntFilter<"Risk"> | number
    projectId?: IntFilter<"Risk"> | number
    description?: StringNullableFilter<"Risk"> | string | null
    mitigation?: StringNullableFilter<"Risk"> | string | null
    riskType?: StringNullableFilter<"Risk"> | string | null
  }

  export type BudgetUpsertWithWhereUniqueWithoutProjectInput = {
    where: BudgetWhereUniqueInput
    update: XOR<BudgetUpdateWithoutProjectInput, BudgetUncheckedUpdateWithoutProjectInput>
    create: XOR<BudgetCreateWithoutProjectInput, BudgetUncheckedCreateWithoutProjectInput>
  }

  export type BudgetUpdateWithWhereUniqueWithoutProjectInput = {
    where: BudgetWhereUniqueInput
    data: XOR<BudgetUpdateWithoutProjectInput, BudgetUncheckedUpdateWithoutProjectInput>
  }

  export type BudgetUpdateManyWithWhereWithoutProjectInput = {
    where: BudgetScalarWhereInput
    data: XOR<BudgetUpdateManyMutationInput, BudgetUncheckedUpdateManyWithoutProjectInput>
  }

  export type BudgetScalarWhereInput = {
    AND?: BudgetScalarWhereInput | BudgetScalarWhereInput[]
    OR?: BudgetScalarWhereInput[]
    NOT?: BudgetScalarWhereInput | BudgetScalarWhereInput[]
    id?: IntFilter<"Budget"> | number
    projectId?: IntFilter<"Budget"> | number
    category?: StringNullableFilter<"Budget"> | string | null
    amountLocal?: FloatNullableFilter<"Budget"> | number | null
    amountUsd?: FloatNullableFilter<"Budget"> | number | null
    period?: StringNullableFilter<"Budget"> | string | null
  }

  export type CofinancingUpsertWithWhereUniqueWithoutProjectInput = {
    where: CofinancingWhereUniqueInput
    update: XOR<CofinancingUpdateWithoutProjectInput, CofinancingUncheckedUpdateWithoutProjectInput>
    create: XOR<CofinancingCreateWithoutProjectInput, CofinancingUncheckedCreateWithoutProjectInput>
  }

  export type CofinancingUpdateWithWhereUniqueWithoutProjectInput = {
    where: CofinancingWhereUniqueInput
    data: XOR<CofinancingUpdateWithoutProjectInput, CofinancingUncheckedUpdateWithoutProjectInput>
  }

  export type CofinancingUpdateManyWithWhereWithoutProjectInput = {
    where: CofinancingScalarWhereInput
    data: XOR<CofinancingUpdateManyMutationInput, CofinancingUncheckedUpdateManyWithoutProjectInput>
  }

  export type CofinancingScalarWhereInput = {
    AND?: CofinancingScalarWhereInput | CofinancingScalarWhereInput[]
    OR?: CofinancingScalarWhereInput[]
    NOT?: CofinancingScalarWhereInput | CofinancingScalarWhereInput[]
    id?: IntFilter<"Cofinancing"> | number
    projectId?: IntFilter<"Cofinancing"> | number
    source?: StringNullableFilter<"Cofinancing"> | string | null
    nature?: StringNullableFilter<"Cofinancing"> | string | null
    amount?: FloatNullableFilter<"Cofinancing"> | number | null
  }

  export type AttachmentUpsertWithWhereUniqueWithoutProjectInput = {
    where: AttachmentWhereUniqueInput
    update: XOR<AttachmentUpdateWithoutProjectInput, AttachmentUncheckedUpdateWithoutProjectInput>
    create: XOR<AttachmentCreateWithoutProjectInput, AttachmentUncheckedCreateWithoutProjectInput>
  }

  export type AttachmentUpdateWithWhereUniqueWithoutProjectInput = {
    where: AttachmentWhereUniqueInput
    data: XOR<AttachmentUpdateWithoutProjectInput, AttachmentUncheckedUpdateWithoutProjectInput>
  }

  export type AttachmentUpdateManyWithWhereWithoutProjectInput = {
    where: AttachmentScalarWhereInput
    data: XOR<AttachmentUpdateManyMutationInput, AttachmentUncheckedUpdateManyWithoutProjectInput>
  }

  export type AttachmentScalarWhereInput = {
    AND?: AttachmentScalarWhereInput | AttachmentScalarWhereInput[]
    OR?: AttachmentScalarWhereInput[]
    NOT?: AttachmentScalarWhereInput | AttachmentScalarWhereInput[]
    id?: IntFilter<"Attachment"> | number
    projectId?: IntFilter<"Attachment"> | number
    fileName?: StringNullableFilter<"Attachment"> | string | null
    filePath?: StringNullableFilter<"Attachment"> | string | null
    type?: StringNullableFilter<"Attachment"> | string | null
    uploadedAt?: DateTimeFilter<"Attachment"> | Date | string
  }

  export type AnnexUpsertWithWhereUniqueWithoutProjectInput = {
    where: AnnexWhereUniqueInput
    update: XOR<AnnexUpdateWithoutProjectInput, AnnexUncheckedUpdateWithoutProjectInput>
    create: XOR<AnnexCreateWithoutProjectInput, AnnexUncheckedCreateWithoutProjectInput>
  }

  export type AnnexUpdateWithWhereUniqueWithoutProjectInput = {
    where: AnnexWhereUniqueInput
    data: XOR<AnnexUpdateWithoutProjectInput, AnnexUncheckedUpdateWithoutProjectInput>
  }

  export type AnnexUpdateManyWithWhereWithoutProjectInput = {
    where: AnnexScalarWhereInput
    data: XOR<AnnexUpdateManyMutationInput, AnnexUncheckedUpdateManyWithoutProjectInput>
  }

  export type AnnexScalarWhereInput = {
    AND?: AnnexScalarWhereInput | AnnexScalarWhereInput[]
    OR?: AnnexScalarWhereInput[]
    NOT?: AnnexScalarWhereInput | AnnexScalarWhereInput[]
    id?: IntFilter<"Annex"> | number
    projectId?: IntFilter<"Annex"> | number
    annexType?: StringFilter<"Annex"> | string
    content?: JsonNullableFilter<"Annex">
  }

  export type ProjectCreateWithoutRisksInput = {
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    organization: OrganizationCreateNestedOneWithoutProjectsInput
    budgets?: BudgetCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingCreateNestedManyWithoutProjectInput
    attachments?: AttachmentCreateNestedManyWithoutProjectInput
    annexes?: AnnexCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutRisksInput = {
    id?: number
    organizationId: number
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    budgets?: BudgetUncheckedCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingUncheckedCreateNestedManyWithoutProjectInput
    attachments?: AttachmentUncheckedCreateNestedManyWithoutProjectInput
    annexes?: AnnexUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutRisksInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutRisksInput, ProjectUncheckedCreateWithoutRisksInput>
  }

  export type ProjectUpsertWithoutRisksInput = {
    update: XOR<ProjectUpdateWithoutRisksInput, ProjectUncheckedUpdateWithoutRisksInput>
    create: XOR<ProjectCreateWithoutRisksInput, ProjectUncheckedCreateWithoutRisksInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutRisksInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutRisksInput, ProjectUncheckedUpdateWithoutRisksInput>
  }

  export type ProjectUpdateWithoutRisksInput = {
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    organization?: OrganizationUpdateOneRequiredWithoutProjectsNestedInput
    budgets?: BudgetUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutRisksInput = {
    id?: IntFieldUpdateOperationsInput | number
    organizationId?: IntFieldUpdateOperationsInput | number
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    budgets?: BudgetUncheckedUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUncheckedUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUncheckedUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutBudgetsInput = {
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    organization: OrganizationCreateNestedOneWithoutProjectsInput
    risks?: RiskCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingCreateNestedManyWithoutProjectInput
    attachments?: AttachmentCreateNestedManyWithoutProjectInput
    annexes?: AnnexCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutBudgetsInput = {
    id?: number
    organizationId: number
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    risks?: RiskUncheckedCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingUncheckedCreateNestedManyWithoutProjectInput
    attachments?: AttachmentUncheckedCreateNestedManyWithoutProjectInput
    annexes?: AnnexUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutBudgetsInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutBudgetsInput, ProjectUncheckedCreateWithoutBudgetsInput>
  }

  export type ProjectUpsertWithoutBudgetsInput = {
    update: XOR<ProjectUpdateWithoutBudgetsInput, ProjectUncheckedUpdateWithoutBudgetsInput>
    create: XOR<ProjectCreateWithoutBudgetsInput, ProjectUncheckedCreateWithoutBudgetsInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutBudgetsInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutBudgetsInput, ProjectUncheckedUpdateWithoutBudgetsInput>
  }

  export type ProjectUpdateWithoutBudgetsInput = {
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    organization?: OrganizationUpdateOneRequiredWithoutProjectsNestedInput
    risks?: RiskUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutBudgetsInput = {
    id?: IntFieldUpdateOperationsInput | number
    organizationId?: IntFieldUpdateOperationsInput | number
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    risks?: RiskUncheckedUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUncheckedUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUncheckedUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutCofinancingsInput = {
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    organization: OrganizationCreateNestedOneWithoutProjectsInput
    risks?: RiskCreateNestedManyWithoutProjectInput
    budgets?: BudgetCreateNestedManyWithoutProjectInput
    attachments?: AttachmentCreateNestedManyWithoutProjectInput
    annexes?: AnnexCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutCofinancingsInput = {
    id?: number
    organizationId: number
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    risks?: RiskUncheckedCreateNestedManyWithoutProjectInput
    budgets?: BudgetUncheckedCreateNestedManyWithoutProjectInput
    attachments?: AttachmentUncheckedCreateNestedManyWithoutProjectInput
    annexes?: AnnexUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutCofinancingsInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutCofinancingsInput, ProjectUncheckedCreateWithoutCofinancingsInput>
  }

  export type ProjectUpsertWithoutCofinancingsInput = {
    update: XOR<ProjectUpdateWithoutCofinancingsInput, ProjectUncheckedUpdateWithoutCofinancingsInput>
    create: XOR<ProjectCreateWithoutCofinancingsInput, ProjectUncheckedCreateWithoutCofinancingsInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutCofinancingsInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutCofinancingsInput, ProjectUncheckedUpdateWithoutCofinancingsInput>
  }

  export type ProjectUpdateWithoutCofinancingsInput = {
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    organization?: OrganizationUpdateOneRequiredWithoutProjectsNestedInput
    risks?: RiskUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutCofinancingsInput = {
    id?: IntFieldUpdateOperationsInput | number
    organizationId?: IntFieldUpdateOperationsInput | number
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    risks?: RiskUncheckedUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUncheckedUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUncheckedUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutAttachmentsInput = {
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    organization: OrganizationCreateNestedOneWithoutProjectsInput
    risks?: RiskCreateNestedManyWithoutProjectInput
    budgets?: BudgetCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingCreateNestedManyWithoutProjectInput
    annexes?: AnnexCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutAttachmentsInput = {
    id?: number
    organizationId: number
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    risks?: RiskUncheckedCreateNestedManyWithoutProjectInput
    budgets?: BudgetUncheckedCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingUncheckedCreateNestedManyWithoutProjectInput
    annexes?: AnnexUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutAttachmentsInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutAttachmentsInput, ProjectUncheckedCreateWithoutAttachmentsInput>
  }

  export type ProjectUpsertWithoutAttachmentsInput = {
    update: XOR<ProjectUpdateWithoutAttachmentsInput, ProjectUncheckedUpdateWithoutAttachmentsInput>
    create: XOR<ProjectCreateWithoutAttachmentsInput, ProjectUncheckedCreateWithoutAttachmentsInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutAttachmentsInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutAttachmentsInput, ProjectUncheckedUpdateWithoutAttachmentsInput>
  }

  export type ProjectUpdateWithoutAttachmentsInput = {
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    organization?: OrganizationUpdateOneRequiredWithoutProjectsNestedInput
    risks?: RiskUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutAttachmentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    organizationId?: IntFieldUpdateOperationsInput | number
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    risks?: RiskUncheckedUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUncheckedUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUncheckedUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutAnnexesInput = {
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    organization: OrganizationCreateNestedOneWithoutProjectsInput
    risks?: RiskCreateNestedManyWithoutProjectInput
    budgets?: BudgetCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingCreateNestedManyWithoutProjectInput
    attachments?: AttachmentCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutAnnexesInput = {
    id?: number
    organizationId: number
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
    risks?: RiskUncheckedCreateNestedManyWithoutProjectInput
    budgets?: BudgetUncheckedCreateNestedManyWithoutProjectInput
    cofinancings?: CofinancingUncheckedCreateNestedManyWithoutProjectInput
    attachments?: AttachmentUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutAnnexesInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutAnnexesInput, ProjectUncheckedCreateWithoutAnnexesInput>
  }

  export type ProjectUpsertWithoutAnnexesInput = {
    update: XOR<ProjectUpdateWithoutAnnexesInput, ProjectUncheckedUpdateWithoutAnnexesInput>
    create: XOR<ProjectCreateWithoutAnnexesInput, ProjectUncheckedCreateWithoutAnnexesInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutAnnexesInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutAnnexesInput, ProjectUncheckedUpdateWithoutAnnexesInput>
  }

  export type ProjectUpdateWithoutAnnexesInput = {
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    organization?: OrganizationUpdateOneRequiredWithoutProjectsNestedInput
    risks?: RiskUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutAnnexesInput = {
    id?: IntFieldUpdateOperationsInput | number
    organizationId?: IntFieldUpdateOperationsInput | number
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    risks?: RiskUncheckedUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUncheckedUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUncheckedUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateManyOrganizationInput = {
    id?: number
    strategicInitiative?: string | null
    interventionDomain?: string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: number | null
    fundingRequested?: number | null
    summary?: string | null
    justification?: string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: string | null
    stakeholders?: string | null
    inclusionDetails?: string | null
    impactSustainability?: string | null
    innovation?: string | null
    knowledgeManagement?: string | null
    status?: string
    meritScore?: number
    submittedAt?: Date | string | null
  }

  export type ProjectUpdateWithoutOrganizationInput = {
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    risks?: RiskUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutOrganizationInput = {
    id?: IntFieldUpdateOperationsInput | number
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    risks?: RiskUncheckedUpdateManyWithoutProjectNestedInput
    budgets?: BudgetUncheckedUpdateManyWithoutProjectNestedInput
    cofinancings?: CofinancingUncheckedUpdateManyWithoutProjectNestedInput
    attachments?: AttachmentUncheckedUpdateManyWithoutProjectNestedInput
    annexes?: AnnexUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateManyWithoutOrganizationInput = {
    id?: IntFieldUpdateOperationsInput | number
    strategicInitiative?: NullableStringFieldUpdateOperationsInput | string | null
    interventionDomain?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryInitiatives?: NullableJsonNullValueInput | InputJsonValue
    secondaryDomains?: NullableJsonNullValueInput | InputJsonValue
    durationMonths?: NullableIntFieldUpdateOperationsInput | number | null
    fundingRequested?: NullableFloatFieldUpdateOperationsInput | number | null
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    justification?: NullableStringFieldUpdateOperationsInput | string | null
    objectives?: NullableJsonNullValueInput | InputJsonValue
    outcomes?: NullableJsonNullValueInput | InputJsonValue
    activities?: NullableJsonNullValueInput | InputJsonValue
    implementationPlan?: NullableStringFieldUpdateOperationsInput | string | null
    stakeholders?: NullableStringFieldUpdateOperationsInput | string | null
    inclusionDetails?: NullableStringFieldUpdateOperationsInput | string | null
    impactSustainability?: NullableStringFieldUpdateOperationsInput | string | null
    innovation?: NullableStringFieldUpdateOperationsInput | string | null
    knowledgeManagement?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    meritScore?: IntFieldUpdateOperationsInput | number
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RiskCreateManyProjectInput = {
    id?: number
    description?: string | null
    mitigation?: string | null
    riskType?: string | null
  }

  export type BudgetCreateManyProjectInput = {
    id?: number
    category?: string | null
    amountLocal?: number | null
    amountUsd?: number | null
    period?: string | null
  }

  export type CofinancingCreateManyProjectInput = {
    id?: number
    source?: string | null
    nature?: string | null
    amount?: number | null
  }

  export type AttachmentCreateManyProjectInput = {
    id?: number
    fileName?: string | null
    filePath?: string | null
    type?: string | null
    uploadedAt?: Date | string
  }

  export type AnnexCreateManyProjectInput = {
    id?: number
    annexType: string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type RiskUpdateWithoutProjectInput = {
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mitigation?: NullableStringFieldUpdateOperationsInput | string | null
    riskType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RiskUncheckedUpdateWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mitigation?: NullableStringFieldUpdateOperationsInput | string | null
    riskType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RiskUncheckedUpdateManyWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mitigation?: NullableStringFieldUpdateOperationsInput | string | null
    riskType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BudgetUpdateWithoutProjectInput = {
    category?: NullableStringFieldUpdateOperationsInput | string | null
    amountLocal?: NullableFloatFieldUpdateOperationsInput | number | null
    amountUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    period?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BudgetUncheckedUpdateWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    category?: NullableStringFieldUpdateOperationsInput | string | null
    amountLocal?: NullableFloatFieldUpdateOperationsInput | number | null
    amountUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    period?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BudgetUncheckedUpdateManyWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    category?: NullableStringFieldUpdateOperationsInput | string | null
    amountLocal?: NullableFloatFieldUpdateOperationsInput | number | null
    amountUsd?: NullableFloatFieldUpdateOperationsInput | number | null
    period?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CofinancingUpdateWithoutProjectInput = {
    source?: NullableStringFieldUpdateOperationsInput | string | null
    nature?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type CofinancingUncheckedUpdateWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    source?: NullableStringFieldUpdateOperationsInput | string | null
    nature?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type CofinancingUncheckedUpdateManyWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    source?: NullableStringFieldUpdateOperationsInput | string | null
    nature?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type AttachmentUpdateWithoutProjectInput = {
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttachmentUncheckedUpdateWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttachmentUncheckedUpdateManyWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnnexUpdateWithoutProjectInput = {
    annexType?: StringFieldUpdateOperationsInput | string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type AnnexUncheckedUpdateWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    annexType?: StringFieldUpdateOperationsInput | string
    content?: NullableJsonNullValueInput | InputJsonValue
  }

  export type AnnexUncheckedUpdateManyWithoutProjectInput = {
    id?: IntFieldUpdateOperationsInput | number
    annexType?: StringFieldUpdateOperationsInput | string
    content?: NullableJsonNullValueInput | InputJsonValue
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}