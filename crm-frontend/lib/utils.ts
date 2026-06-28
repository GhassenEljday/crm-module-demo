/**
 * 
 * @param amount Number to be formatted 
 * @returns formatted amount
 */
export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
    }).format(amount);
  }
  
  /**
   * 
   * @param date Date to be formatted
   * @returns Return readble date
   */
  export const formatDate = (date: string): string => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(date));
  }