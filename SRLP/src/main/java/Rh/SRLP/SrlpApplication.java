package Rh.SRLP;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@ToString
@Data
@Setter
@EqualsAndHashCode
@Getter
@SpringBootApplication
public class SrlpApplication {

	public static void main(String[] args) {
		SpringApplication.run(SrlpApplication.class, args);
	}

}
