/** What one customer has to do with one product. */
export interface MyWords { rating: number; comment: string; status: "Pending" | "Approved" | "Rejected" }
export interface Mine { signedIn: boolean; liked: boolean; review: MyWords | null }
