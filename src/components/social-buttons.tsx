import { GithubIcon } from "@/components/icons/github";
import { LinkedinIcon } from "@/components/icons/linkedin";
import { Button } from "@/components/ui/button";

export function GithubButton() {
	return (
		<Button asChild variant="outline" className="flex items-center gap-2">
			<a
				href="https://github.com/PHosking"
				target="_blank"
				rel="noopener noreferrer"
			>
				<GithubIcon className="size-4" />
				<span>GitHub</span>
			</a>
		</Button>
	);
}

export function LinkedinButton() {
	return (
		<Button asChild variant="outline" className="flex items-center gap-2">
			<a
				href="https://www.linkedin.com/in/pat-hosking/"
				target="_blank"
				rel="noopener noreferrer"
			>
				<LinkedinIcon className="size-4" />
				<span>LinkedIn</span>
			</a>
		</Button>
	);
}

export function GithubIconLink() {
	return (
		<Button
			asChild
			variant="outline"
			size="icon"
			className="rounded-full w-8 h-8"
		>
			<a
				href="https://github.com/PHosking"
				target="_blank"
				rel="noopener noreferrer"
			>
				<GithubIcon className="size-4" />
			</a>
		</Button>
	);
}

export function LinkedinIconLink() {
	return (
		<Button
			asChild
			variant="outline"
			size="icon"
			className="rounded-full w-8 h-8"
		>
			<a
				href="https://www.linkedin.com/in/pat-hosking/"
				target="_blank"
				rel="noopener noreferrer"
			>
				<LinkedinIcon className="size-4" />
			</a>
		</Button>
	);
}
