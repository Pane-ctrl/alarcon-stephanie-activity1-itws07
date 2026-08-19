import { CanActivateFn, CanDeactivateFn } from '@angular/router';

export interface CanComponentDeactivate{
  hasUnsavedChanges: () => boolean;
}

export const canDeactivateGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => {

  if (component.hasUnsavedChanges && component.hasUnsavedChanges()){
      return confirm('You have unsave changes! Do you really want to leave?')
  }
  return true;
};