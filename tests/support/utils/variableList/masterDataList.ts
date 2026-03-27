import masterData from '../../../fixtures/variableList/masterData.json';

export const masterDataList: {
    thankYouMessage: string;
    checkoutCompleteMessage: string;
    eyesCartPageItems: string;
    eyesCheckoutStepOne: string;
    eyesCheckoutStepTwo: string;
    eyesCheckoutCompletePage: string;
    eyesInventoryPage: string;
    eyesInventoryPageAfterAddingItem: string;
    eyesCartPageMultipleItems: string;
    productPageTitle: string;
} = {
    thankYouMessage: masterData.CheckoutPage.thankYouMessage,
    checkoutCompleteMessage: masterData.CheckoutPage.checkoutCompleteMessage,
    eyesCartPageItems: masterData.logs.eyesCartPageItems,
    eyesCheckoutStepOne: masterData.logs.eyesCheckoutStepOne,
    eyesCheckoutStepTwo: masterData.logs.eyesCheckoutStepTwo,
    eyesCheckoutCompletePage: masterData.logs.eyesCheckoutCompletePage,
    eyesInventoryPage: masterData.logs.eyesInventoryPage,
    eyesInventoryPageAfterAddingItem: masterData.logs.eyesInventoryPageAfterAddingItem,
    eyesCartPageMultipleItems: masterData.logs.eyesCartPageMultipleItems,
    productPageTitle: masterData.Pages.ProductPageTitle
};