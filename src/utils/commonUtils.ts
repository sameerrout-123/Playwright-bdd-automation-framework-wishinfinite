import { Locator } from "@playwright/test";
import { pageFixture } from "../hooks/browserContextFixture";

export class commonUtils {
  /**
   * Waits for a locator to become visible and fills it with the given text.
   *
   * @param InputLocator - The locator of the input field.
   * @param name - The text to fill in the input field.
   */
  public async commonInput(InputLocator: Locator, name: string) {
    try {
      await InputLocator.waitFor({ state: 'visible' });
      await InputLocator.fill(name);
    } catch (error) {
      console.error("Error in commonInput:", error);
      throw error;
    }
  }

  /**
   * Waits for a locator to become visible and performs a click action.
   *
   * @param InputLocator - The locator of the element to click.
   */
  public async commonClick(InputLocator: Locator) {
    try {
      await InputLocator.waitFor({ state: 'visible' });
      await InputLocator.click();
    } catch (error) {
      console.error("Error in commonClick:", error);
      throw error;
    }
  }

  /**
   * Waits for a dropdown and selects an option by visible text.
   *
   * @param dropdownLocator - The locator for the dropdown element.
   * @param visibleText - The visible text of the option to select. 
   */
  public async commonSelectDropdownByVisibleText(dropdownLocator: Locator, visibleText: string): Promise<void> {
    try {
      await dropdownLocator.waitFor({ state: 'visible' });
      await dropdownLocator.click();
      await dropdownLocator.selectOption({ label: visibleText });
    } catch (error) {
      console.error("Error in commonSelectDropdownByVisibleText:", error);
      throw error;
    }
  }

  /**
   * Selects a dropdown option by its value.
   *
   * @param dropdownLocator - The locator for the dropdown element.
   * @param value - The value of the option to be selected.
   */
  public async selectDropdownByValue(dropdownLocator: Locator, value: string): Promise<void> {
    try {
      await dropdownLocator.waitFor({ state: 'visible' });
      await dropdownLocator.click();
      await dropdownLocator.selectOption({ value });
    } catch (error) {
      console.error("Error in selectDropdownByValue:", error);
      throw error;
    }
  }

  /**
   * Selects a dropdown option by its index.
   * Throws an error if the index is out of bounds.
   *
   * @param dropdownLocator - The locator for the dropdown element.
   * @param index - The index of the option to select.
   */
  public async selectDropdownByIndex(dropdownLocator: Locator, index: number): Promise<void> {
    try {
      await dropdownLocator.waitFor({ state: 'visible' });
      await dropdownLocator.click();
      const options = await dropdownLocator.locator('option').elementHandles();
      if (index < 0 || index >= options.length) {
        throw new Error(`Index ${index} is out of bounds for the dropdown options.`);
      }
      const optionToSelect = options[index];
      const value = await optionToSelect.getAttribute('value');
      if (value !== null) {
        await dropdownLocator.selectOption({ value });
      } else {
        throw new Error(`Cannot select option at index ${index}: no value attribute found.`);
      }
    } catch (error) {
      console.error("Error in selectDropdownByIndex:", error);
      throw error;
    }
  }

  /**
   * Pauses execution for a specified duration.
   *
   * @param timeout - The duration in milliseconds to pause.
   */
  public async waitForTimeout(timeout: number): Promise<void> {
    try {
      return new Promise(resolve => setTimeout(resolve, timeout));
    } catch (error) {
      console.error("Error in waitForTimeout:", error);
      throw error;
    }
  }

  /**
   * Pauses execution for a specified number of milliseconds.
   *
   * @param milliseconds - The duration in milliseconds to sleep.
   */
  private async sleep(milliseconds: number): Promise<void> {
    try {
      return new Promise(resolve => setTimeout(resolve, milliseconds));
    } catch (error) {
      console.error("Error in sleep:", error);
      throw error;
    }
  }

  /**
   * Checks only checkboxes with values matching the provided array.
   * Includes try-catch for error handling.
   *
   * @param checkBoxGroupLocator - Locator for the group of checkboxes.
   * @param valuesToCheck - Array of string values to check.
   */
  public async checkCheckboxesByValue(checkBoxGroupLocator: Locator, valuesToCheck: string[]): Promise<void> {
    try {
      const count = await checkBoxGroupLocator.count();
      for (let i = 0; i < count; i++) {
        const checkbox = checkBoxGroupLocator.nth(i);
        const value = await checkbox.getAttribute('value');
        if (value && valuesToCheck.includes(value)) {
          await checkbox.waitFor({ state: 'visible' });
          if (!(await checkbox.isChecked())) {
            await checkbox.check();
          }
        }
      }
    } catch (error) {
      console.error('Error while checking checkboxes:', error);
      throw error;
    }
  }

  // Press any keyboard key globally
  async pressKeyboardKey(key: string): Promise<void> {
    try {
      await pageFixture.page.keyboard.press(key);
      console.log(`Pressed keyboard key: ${key}`);
    } catch (error) {
      console.error(`Failed to press key: ${key}`, error);
      // Optionally, you can throw here if you need the test to fail on keyboard press errors.
      // throw error;
    } finally {
      // Optional: logging or cleanup
    }
  }

  //  Upload file
  async uploadFile(locator: string, filePath: string): Promise<void> {
    try {
      await pageFixture.page.setInputFiles(locator, filePath);
      console.log(`Uploaded file: ${filePath} to ${locator}`);
    } catch (error) {
      console.error(`Failed to upload file: ${filePath} to ${locator}`, error);
    } finally {
      // Optional: extra logging/cleanup
    }
  }

  // Toggle switch (checkbox-based)

  async toggleSwitch(locator: string, turnOn: boolean): Promise<void> {

    try {

      const element = pageFixture.page.locator(locator);

      if (turnOn) {

        if (!(await element.isChecked())) {

          await element.check();

          console.log(`Toggled ON: ${locator}`);

        } else {

          console.log(`Already ON: ${locator}`);

        }

      } else {

        if (await element.isChecked()) {

          await element.uncheck();

          console.log(`Toggled OFF: ${locator}`);

        } else {

          console.log(`Already OFF: ${locator}`);

        }

      }

    } catch (error) {

      console.error(`Failed to toggle switch: ${locator}`, error);

    } finally {

      // Optional logging/cleanup

    }

  }

  // Select multiple checkboxes

  async selectMultipleCheckboxes(locators: string[], check: boolean = true): Promise<void> {

    try {

      for (const locator of locators) {

        const element = pageFixture.page.locator(locator);

        if (check) {

          if (!(await element.isChecked())) {

            await element.check();

            console.log(`Checked: ${locator}`);

          } else {

            console.log(`Already checked: ${locator}`);

          }

        } else {

          if (await element.isChecked()) {

            await element.uncheck();

            console.log(`Unchecked: ${locator}`);

          } else {

            console.log(`Already unchecked: ${locator}`);

          }

        }

      }

    } catch (error) {

      console.error(`Failed to handle multiple checkboxes`, error);

    } finally {

      // Optional: logging/cleanup

    }

  }

  // Hover over element and get its text
  async hoverAndGetText(locator: string): Promise<string | null> {
    let text: string | null = null;
    try {
      const element = pageFixture.page.locator(locator);
      await element.hover();
      text = await element.textContent();
      console.log(`Hovered over ${locator} and got text: ${text}`);
    } catch (error) {
      console.error(`Failed to hover and get text from ${locator}`, error);
    } finally {
      return text;
    }
  }

  // Move slider to a specific value
  async moveSlider(locator: string, value: string): Promise<void> {
    try {
      const element = pageFixture.page.locator(locator);
      await element.fill(value); // Works for input[type=range]
      console.log(`Moved slider ${locator} to value: ${value}`);
    } catch (error) {
      console.error(`Failed to move slider ${locator} to value: ${value}`, error);
    } finally {
      // Optional logging/cleanup
    }
  }

  // Select multiple options from dropdown
  async selectMultipleOptions(locator: string, values: string[]): Promise<void> {
    try {
      await pageFixture.page.selectOption(locator, values);
      console.log(`Selected multiple values [${values.join(", ")}] from ${locator}`);
    } catch (error) {
      console.error(`Failed to select multiple values [${values.join(", ")}] from ${locator}`, error);
    } finally {
      // Optional logging/cleanup
    }
  }

  // Drag one element and drop onto another

  async dragAndDrop(sourceLocator: string, targetLocator: string): Promise<void> {

    try {

      const source = pageFixture.page.locator(sourceLocator);

      const target = pageFixture.page.locator(targetLocator);

      await source.dragTo(target);

      console.log(`Dragged ${sourceLocator} and dropped on ${targetLocator}`);

    } catch (error) {

      console.error(`Failed to drag ${sourceLocator} and drop on ${targetLocator}`, error);

    } finally {

    }

  }

}
