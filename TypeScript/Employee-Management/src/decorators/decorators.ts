export function LogClass<T extends new (...args: any[]) => object>(target: T): T {
    console.log(`[LogClass] ${target.name} has been created.`);
    return target;
}

export function LogMethod(
    target: object,
    propertyKey: string | symbol,
    descriptor: PropertyDescriptor
): PropertyDescriptor {
    const originalMethod = descriptor.value as (...args: unknown[]) => unknown;

    if (typeof originalMethod !== "function") {
        return descriptor;
    }

    descriptor.value = function (
        this: unknown,
        ...args: unknown[]
    ): unknown {
        console.log(`[LogMethod] ${String(propertyKey)} was called.`);
        return originalMethod.apply(this, args);
    };

    return descriptor;
}

export function Required(target: object, propertyKey: string | symbol): void {
    const values = new WeakMap<object, unknown>();

    Object.defineProperty(target, propertyKey, {
        configurable: true,
        enumerable: true,
        get(this: object): unknown {
            return values.get(this);
        },
        set(this: object, newValue: unknown): void {
            const isEmptyString =
                typeof newValue === "string" && newValue.trim().length === 0;
            const isInvalidNumber =
                typeof newValue === "number" &&
                (!Number.isFinite(newValue) || newValue <= 0);

            if (
                newValue === undefined ||
                newValue === null ||
                isEmptyString ||
                isInvalidNumber
            ) {
                throw new Error(
                    `${String(propertyKey)} is required and must be valid.`
                );
            }

            values.set(this, newValue);
        }
    });
}
