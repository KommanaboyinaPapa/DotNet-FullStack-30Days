export abstract class User {
    constructor(
        public userId: number,
        public name: string,
        public email: string
    ) {}

    abstract displayRole(): void;

    protected getUserSummary(): string {
        return `${this.name} (ID: ${this.userId})`;
    }

    login(): void {
        console.log(`${this.getUserSummary()} logged in successfully.`);
    }
}