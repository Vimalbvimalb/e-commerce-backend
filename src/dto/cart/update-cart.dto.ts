import { IsInt, Min, Max, IsNotEmpty } from 'class-validator';

export class UpdateCartDto {
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @Max(100)
  quantity!: number;
}
