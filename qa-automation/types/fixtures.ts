export interface TestUser {
    readonly email: string;
    readonly password: string;


}

import { RecipeCategory } from './enums';
export interface RecipeFixture {  
    readonly title: string;  
    readonly description: string;  
    readonly time: string;  
    readonly calories: string;  
    readonly category: RecipeCategory;  
    readonly ingredientName: string;  
    readonly ingredientAmount: string;  
    readonly instructions: string;}

    export interface GenerateTestUser extends TestUser {
    readonly username: string;

}