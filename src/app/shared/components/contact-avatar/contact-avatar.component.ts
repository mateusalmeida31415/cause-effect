import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { InitialsPipe } from '../../pipes/initials.pipe';

@Component({
  selector: 'app-contact-avatar',
  imports: [InitialsPipe],
  templateUrl: './contact-avatar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactAvatarComponent {
  name = input.required<string>();
  size = input<"sm" | "lg">("sm");
  sizeClasses = computed(() => {
    return this.size() === "lg" 
      ? 
        "flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl font-bold text-white shadow" 
      : 
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 transition-colors duration-300 motion-reduce:transition-none group-aria-pressed:bg-white/20 group-aria-pressed:text-white";
  });
}
