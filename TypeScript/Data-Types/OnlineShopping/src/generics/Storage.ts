export class Storage<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    getItem(index: number): T {
        if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
            throw new RangeError(`No item exists at index ${index}.`);
        }

        return this.items[index];
    }

    getAllItems(): T[] {
        return [...this.items];
    }
}
